"""Loopback mock only. No real course can be opened by the client."""
import json, secrets, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

class Ledger:
    def __init__(self):
        self.orders = {}
        self.open = True
        self.capacity = 20

    def handle(self, request, admin=False):
        now = int(time.time())
        for order in self.orders.values():
            if order['status']=='pending' and order['expires']<=now:
                order['status']='expired'
        action = request['action']
        if action=='list' and admin:
            return list(self.orders.values())
        if action=='create':
            key = request['key']
            method = request['method']
            if request['batch']!='demo' or not self.open or method not in ('QRIS','Transfer'):
                raise ValueError()
            if not isinstance(key,str) or len(key)!=36:
                raise ValueError()
            for order in self.orders.values():
                if secrets.compare_digest(order['key'],key):
                    if order['method']!=method:
                        raise ValueError()
                    return order
            if sum(o['status'] in ('pending','enrolled') for o in self.orders.values())>=self.capacity:
                raise ValueError()
            token = secrets.token_urlsafe(32)
            self.orders[token]=dict(invoice=token,key=key,method=method,amount=299000,
                                    status='pending',expires=now+900,batch='demo',terms='mock-1')
            return self.orders[token]
        order=self.orders[request['invoice']]
        if action=='read':
            return order
        if not admin or order['status']!='pending':
            raise ValueError()
        if action=='cancel':
            order['status']='cancelled'
        elif action=='confirm' and self.open and request['amount']==order['amount']:
            ref=request['reference']
            if not isinstance(ref,str) or not ref.startswith('TEST-') or not 6<=len(ref)<=40:
                raise ValueError()
            if any(o.get('reference')==ref for o in self.orders.values()):
                raise ValueError()
            order.update(status='enrolled',reference=ref,confirmed=now)
        else:
            raise ValueError()
        return order

ledger=Ledger()
secret=secrets.token_urlsafe(32)
class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def reply(self,status,body,mime='application/json'):
        self.send_response(status)
        self.send_header('Content-Type',mime+'; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'self'; base-uri 'none'")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path in ('/','/mock.js','/mock.css'):
            file,mime={'/':('mock.html','text/html'),'/mock.js':('mock.js','text/javascript'),
                       '/mock.css':('mock.css','text/css')}[self.path]
            self.reply(200,Path(__file__).with_name(file).read_bytes(),mime)
        else:
            self.reply(404,b'{}')

    def do_POST(self):
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=2048 or self.path!='/api' or self.headers.get('Content-Type')!='application/json':
                raise ValueError()
            if self.headers.get('Origin')!='http://127.0.0.1:8765':
                raise ValueError()
            admin=secrets.compare_digest(self.headers.get('Authorization',''),'Bearer '+secret)
            data=ledger.handle(json.loads(self.rfile.read(size)),admin)
            self.reply(200,json.dumps(data).encode())
        except (KeyError,ValueError,TypeError):
            self.reply(400,b'{}')

if __name__=='__main__':
    print('Local mock admin',secret,flush=True)
    HTTPServer(('127.0.0.1',8765),Handler).serve_forever()
