from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, Any
app = FastAPI(title="MarketSphere Pricing and Recommendations", version="1.1.0")
class Commission(BaseModel):
    gross_cents: int = Field(ge=0)
    rate_percent: float = Field(ge=0, le=50)
class Promotion(BaseModel):
    subtotal_cents: int = Field(ge=0)
    percent_off: int = Field(ge=0, le=90)
class Line(BaseModel):
    unit_price_cents: int = Field(ge=0)
    quantity: int = Field(gt=0, le=10000)
class Recommendation(BaseModel):
    user_id: Optional[str] = None
    history_product_ids: list[str] = Field(default_factory=list)
    catalog: list[dict[str, Any]] = Field(default_factory=list)
@app.get('/health')
def health(): return {'status':'ok','service':'recommendations'}
@app.post('/pricing/commission')
def commission(x: Commission):
    fee = round(x.gross_cents * x.rate_percent / 100)
    return {'commission_cents':fee,'seller_net_cents':x.gross_cents-fee}
@app.post('/pricing/promotion')
def promotion(x: Promotion):
    discount=x.subtotal_cents*x.percent_off//100
    return {'discount_cents':discount,'total_cents':x.subtotal_cents-discount}
@app.post('/pricing/total')
def total(lines: list[Line]):
    return {'subtotal_cents':sum(x.unit_price_cents*x.quantity for x in lines),'line_count':len(lines)}
@app.post('/feeds/normalize')
def normalize(rows: list[dict[str,Any]]):
    if len(rows)>5000: raise HTTPException(413,'Maximum 5000 rows per feed')
    good=[];errors=[];seen=set()
    for i,row in enumerate(rows):
        try:
            name=str(row.get('name','')).strip();sku=str(row.get('sku','')).strip().upper();price=int(row.get('price_cents',0))
            if not name or not sku or price<=0: raise ValueError('name, sku and positive price_cents required')
            if sku in seen: raise ValueError('duplicate SKU in feed')
            seen.add(sku);good.append({'name':name,'sku':sku,'price_cents':price,'category':str(row.get('category','Uncategorized')).strip().title()})
        except (ValueError,TypeError) as e: errors.append({'row':i,'error':str(e)})
    return {'processed':len(good),'rejected':len(errors),'items':good,'errors':errors}
@app.post('/recommendations')
def recommendations(x: Recommendation):
    if not x.catalog: return {'items':[],'reason':'empty_catalog'}
    history=set(x.history_product_ids);seen=[p for p in x.catalog if p.get('id') in history]
    if seen:
        similar=[p for p in x.catalog if p.get('id') not in history and p.get('category')==seen[0].get('category')]
        if similar: return {'items':similar[:10],'reason':'similar_category_from_history'}
    remaining=[p for p in x.catalog if p.get('id') not in history]
    return {'items':sorted(remaining,key=lambda p:p.get('popularity',0),reverse=True)[:10],'reason':'popular_fallback_no_history'}
