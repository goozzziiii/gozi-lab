from staging.checkout import Ledger
from uuid import uuid4
import unittest

class Checkout(unittest.TestCase):
    def test_lifecycle(self):
        ledger=Ledger()
        ledger.capacity=1
        call=ledger.handle
        req=dict(action='create',key=str(uuid4()),batch='demo',method='QRIS',amount=1)
        for batch in ['lvl-01','lvl-02','lvl-03']:
            self.assertRaises(ValueError,call,dict(req,batch=batch))
        order=call(req)
        self.assertEqual(order['amount'],299000)
        self.assertEqual(call(req),order)
        another=dict(req,key=str(uuid4()))
        self.assertRaises(ValueError,call,another)
        confirm=dict(invoice=order['invoice'],action='confirm',amount=299000,reference='TEST-1')
        self.assertRaises(ValueError,call,confirm)
        self.assertRaises(ValueError,call,dict(confirm,amount=1),True)
        ledger.open=False
        self.assertRaises(ValueError,call,confirm,True)
        ledger.open=True
        order['expires']=0
        self.assertRaises(ValueError,call,confirm,True)
        confirm['invoice']=call(another)['invoice']
        self.assertEqual(call(confirm,True)['status'],'enrolled')
        self.assertRaises(ValueError,call,confirm,True)
        ledger.capacity=2
        confirm['invoice']=call(dict(req,key=str(uuid4()),method='Transfer'))['invoice']
        self.assertRaises(ValueError,call,confirm,True)
        self.assertEqual(call(dict(confirm,action='cancel'),True)['status'],'cancelled')
        self.assertRaises(KeyError,call,dict(action='list'))
        self.assertEqual(len(call(dict(action='list'),True)),3)
unittest.main()
