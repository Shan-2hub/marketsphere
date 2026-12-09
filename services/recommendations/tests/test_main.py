from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health(): assert client.get('/health').json()['status']=='ok'
def test_commission(): assert client.post('/pricing/commission',json={'gross_cents':10000,'rate_percent':10}).json()['commission_cents']==1000
def test_promotion(): assert client.post('/pricing/promotion',json={'subtotal_cents':10000,'percent_off':10}).json()['total_cents']==9000
def test_feed_duplicate_rejected():
    r=client.post('/feeds/normalize',json=[{'name':'Bag','sku':'a1','price_cents':100},{'name':'Duplicate','sku':'A1','price_cents':200}])
    assert r.json()['processed']==1 and r.json()['rejected']==1
def test_recommendation_fallback(): assert client.post('/recommendations',json={'catalog':[{'id':'1','category':'bags','popularity':2}]}).json()['reason']=='popular_fallback_no_history'
