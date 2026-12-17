"use client";
import { useState } from "react";

const PRODUCTS = [
  {id:1, sku:"VC-001", name:"India 1 Rupee Coin 2010 Hyderabad", country:"India", year:2010, cat:"Coin", price:27.50, stock:25, rarity:"Rare", img:"🪙"},
  {id:2, sku:"VC-002", name:"British India 1/12 Anna 1928", country:"British India", year:1928, cat:"Rare Coin", price:199, stock:2, rarity:"Very Rare", img:"👑"},
  {id:3, sku:"VC-003", name:"India 100 Rs Fancy 786 Note UNC", country:"India", year:2021, cat:"Rare Note", price:1990, stock:5, rarity:"Very Rare", img:"🧾"},
  {id:4, sku:"VC-004", name:"India 10 Rs Note 2021 UNC", country:"India", year:2021, cat:"Banknote", price:35, stock:50, rarity:"Common", img:"💵"},
  {id:5, sku:"VC-005", name:"120 Coins Album Leather Premium", country:"Accessories", year:2024, cat:"Album", price:499, stock:15, rarity:"Premium", img:"📚"},
  {id:6, sku:"VC-006", name:"India 5 Rs Allahabad UNC Coin", country:"India", year:2016, cat:"Coin", price:149, stock:8, rarity:"Rare", img:"🪙"},
  {id:7, sku:"VC-007", name:"USA 1 Dollar Coin 1979", country:"USA", year:1979, cat:"Coin", price:349, stock:12, rarity:"Rare", img:"🇺🇸"},
  {id:8, sku:"VC-008", name:"UK 1 Pound Coin 1983", country:"UK", year:1983, cat:"Coin", price:299, stock:10, rarity:"Rare", img:"🇬🇧"},
];

export default function Home(){
  const [search,setSearch]=useState("");
  const [cat,setCat]=useState("All");
  const [cart,setCart]=useState([]);
  const [showCart,setShowCart]=useState(false);
  const filtered = PRODUCTS.filter(p => (cat==="All"||p.cat===cat) && p.name.toLowerCase().includes(search.toLowerCase()));
  const subtotal = cart.reduce((s,p)=>s+p.price,0);
  const gst = subtotal*0.18;
  const total = subtotal+gst+(cart.length?50:0);
  const addCart=(p)=>{ if(p.stock<=0) return alert("Out of Stock"); setCart([...cart,p]); alert(p.name+" Cart me add ho gaya!"); }
  const placeOrder=()=>{
    let msg = "NEW ORDER - Vintagecurency\nItems: " + cart.map(p=>p.name).join(', ') + "\nSubtotal: Rs " + subtotal.toFixed(2) + "\nGST 18%: Rs " + gst.toFixed(2) + "\nDelivery: Rs 50\nTOTAL: Rs " + total.toFixed(2);
    window.open('https://wa.me/919000000001?text='+encodeURIComponent(msg),'_blank');
  }
  return (
    <div style={{fontFamily:'Arial', maxWidth:1200, margin:'auto', padding:0, background:'#FFFDF5'}}>
      <div style={{background:'#C9A227', textAlign:'center', padding:7, fontSize:12, fontWeight:700}}>COD Available All India | 9000000001 | GST Bill Ke Saath</div>
      <header style={{display:'flex', gap:10, alignItems:'center', padding:'14px 16px', background:'#fff', position:'sticky', top:0, zIndex:100, boxShadow:'0 2px 10px rgba(0,0,0,.08)'}}>
        <div style={{fontWeight:900, fontSize:20, lineHeight:1}}>VINTAGE<span style={{color:'#C9A227', display:'block', fontSize:10, letterSpacing:3}}>CURENCY</span></div>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search coin, note, country, year..." style={{flex:1, padding:10, borderRadius:20, border:'1px solid #ddd', outline:'none'}} />
        <button onClick={()=>setShowCart(true)} style={{background:'#0F1F1A', color:'#fff', padding:'10px 16px', borderRadius:20, border:'none', fontWeight:700}}>Cart ({cart.length})</button>
      </header>
      <div style={{background:'linear-gradient(135deg,#0F1F1A,#1E3A2B)', color:'#fff', padding:'36px 16px', textAlign:'center'}}>
        <small style={{background:'#fff', color:'#111', padding:'6px 14px', borderRadius:20, fontWeight:800, fontSize:11}}>TRUSTED BY 10,000+ COLLECTORS</small>
        <h1 style={{fontSize:32, lineHeight:1.2, margin:'14px 0 8px'}}>Rare Coins & Notes<br/><span style={{color:'#C9A227'}}>From Around The World</span></h1>
        <p style={{opacity:.85, fontSize:14}}>100% Original | GST Invoice | COD + UPI + International Cards | Worldwide Shipping</p>
        <div style={{display:'flex', gap:10, justifyContent:'center', marginTop:16}}><a href="#products" style={{background:'#C9A227', color:'#111', padding:'12px 22px', borderRadius:25, textDecoration:'none', fontWeight:800}}>Shop Best Sellers</a><a href="https://wa.me/919000000001" style={{background:'#fff', color:'#111', padding:'12px 22px', borderRadius:25, textDecoration:'none', fontWeight:800}}>WhatsApp Order</a></div>
      </div>
      <div style={{display:'flex', gap:8, overflowX:'auto', padding:'14px 16px'}}>
        {["All","Coin","Rare Coin","Banknote","Rare Note","Album"].map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{whiteSpace:'nowrap', padding:'8px 16px', borderRadius:20, border:'1px solid #ddd', background:cat===c?'#0F1F1A':'#fff', color:cat===c?'#fff':'#111', fontWeight:700}}>{c}</button>
        ))}
      </div>
      <div id="products" style={{padding:'0 16px 20px'}}>
        <h2>All Products <span style={{fontSize:13, color:'#888'}}>({filtered.length} Showing)</span></h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, marginTop:12}}>
          {filtered.map(p=>(
            <div key={p.id} style={{border:'1px solid #eee', borderRadius:14, overflow:'hidden', background:'#fff'}}>
              <div style={{height:140, background:'#F8F6EF', display:'flex', alignItems:'center', justifyContent:'center', fontSize:50}}>{p.img}</div>
              <div style={{padding:12}}>
                <div style={{fontSize:10, color:'#A81E1E', fontWeight:800}}>{p.rarity} | {p.sku}</div>
                <b style={{fontSize:13, display:'block', margin:'4px 0', minHeight:36}}>{p.name}</b>
                <small>{p.country} | {p.year} | {p.cat}</small><br/>
                <small style={{color:p.stock<=5?'red':'green', fontWeight:700}}>{p.stock<=0?'Out of Stock':p.stock<=5?'Sirf '+p.stock+' bache':'Stock: '+p.stock}</small>
                <div style={{fontWeight:900, fontSize:18, marginTop:4}}>Rs {p.price} <small style={{fontSize:11, color:'green'}}>+ GST</small></div>
                <button onClick={()=>addCart(p)} style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:10, borderRadius:8, marginTop:8, border:'none', fontWeight:700}}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{margin:'0 16px 20px', background:'#EAF7EE', border:'2px dashed green', borderRadius:14, padding:18, textAlign:'center'}}>
        <h3>100% Secure Payment - All Methods Accepted</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10, marginTop:12, textAlign:'left', fontSize:13}}>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>UPI<br/>GPay | PhonePe | Paytm</div>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>Debit / Credit Card<br/>Visa | Mastercard | RuPay</div>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>NetBanking<br/>All Indian Banks</div>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>International Card<br/>USD | EUR | GBP | AUD | CAD</div>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>PayPal<br/>For International Buyers</div>
          <div style={{background:'#fff', padding:12, borderRadius:10}}>COD<br/>Cash On Delivery - India</div>
        </div>
        <p style={{fontSize:12, marginTop:12}}>UPI: <b>9000000001@upi</b> | WhatsApp: <b>9000000001</b></p>
        <p style={{fontSize:11, marginTop:6}}>Card details kabhi save nahi hote. Payment Razorpay / Stripe secure gateway se hota hai.</p>
      </div>
      <div style={{margin:'0 16px 20px', background:'#FFF8E1', padding:18, borderRadius:14}}><h3>Customer Reviews</h3><p style={{fontSize:13, marginTop:8}}>Rahul - Jaipur: Coin bilkul photo jaisa aaya, packing premium thi.</p><p style={{fontSize:13, marginTop:6}}>Priya - Delhi: Fancy 786 note UNC me tha, highly recommended.</p></div>
      <footer style={{background:'#0F1F1A', color:'#fff', padding:24, textAlign:'center', fontSize:13}}>VINTAGECURENCY<br/>Rare Coins | Banknotes | Fancy Numbers | Albums<br/>9000000001 | About | Privacy | Shipping | Returns<br/>2026 Vintagecurency</footer>
      {showCart && (
        <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,.6)', zIndex:300, display:'flex', justifyContent:'center', alignItems:'flex-end'}}>
          <div style={{background:'#fff', width:'100%', maxWidth:480, borderRadius:'18px 18px 0 0', padding:20, maxHeight:'92vh', overflow:'auto'}}>
            <h3>Cart + GST Bill</h3>
            <p style={{fontSize:13, margin:'8px 0'}}>{cart.length?cart.map(p=>p.name+' - Rs '+p.price).join(', '):'Cart Empty Hai'}</p>
            <div style={{background:'#f9f9f9', padding:12, borderRadius:10, fontSize:13, lineHeight:1.8}}><b>GST Bill:</b><br/>Subtotal: Rs {subtotal.toFixed(2)}<br/>GST (18%): Rs {gst.toFixed(2)}<br/>Delivery: Rs {cart.length?50:0}<br/><b>Total: Rs {total.toFixed(2)}</b></div>
            <div style={{fontSize:12, marginTop:10, background:'#EAF7EE', padding:10, borderRadius:8}}><b>Payment Options:</b><br/>UPI | Card | NetBanking | International Card | PayPal | COD</div>
            <button onClick={placeOrder} style={{width:'100%', background:'#1B7A43', color:'#fff', padding:14, border:'none', borderRadius:10, fontWeight:800, marginTop:10}}>Place Order on WhatsApp</button>
            <button onClick={()=>setShowCart(false)} style={{width:'100%', marginTop:8, padding:10, border:'none', borderRadius:10}}>Close</button>
          </div>
        </div>
      )}
      <a href="https://wa.me/919000000001" style={{position:'fixed', bottom:18, right:14, background:'#25D366', color:'#fff', padding:'13px 18px', borderRadius:50, fontWeight:800, textDecoration:'none', zIndex:200}}>WhatsApp</a>
    </div>
  )
  }
