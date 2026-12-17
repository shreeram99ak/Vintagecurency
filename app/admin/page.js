"use client";
import { useState } from "react";

export default function Admin(){
  const [pass,setPass]=useState("");
  const [unlocked,setUnlocked]=useState(false);
  const [tab,setTab]=useState("Dashboard");

  // PASSWORD CHECK - Bina iske Dashboard nahi khulega
  if(!unlocked){
    return (
      <div style={{fontFamily:'Arial', background:'#0F1F1A', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:20}}>
        <div style={{background:'#fff', padding:28, borderRadius:16, width:'100%', maxWidth:380, textAlign:'center'}}>
          <div style={{fontWeight:900, fontSize:22}}>VINTAGE<span style={{color:'#C9A227'}}>CURENCY</span></div>
          <p style={{fontSize:13, marginTop:6, color:'#666'}}>🔒 Admin Panel - Owner Only</p>
          <p style={{fontSize:12, marginTop:10, background:'#FFF8E1', padding:10, borderRadius:8}}>Ye page sirf Malik ke liye hai.<br/>Bina Password ke nahi khulega.</p>
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Enter Admin Password" style={{display:'block', width:'100%', padding:12, marginTop:16, border:'1px solid #ddd', borderRadius:10, fontSize:14}} />
          <button onClick={()=>{ if(pass==="shreeram9"){ setUnlocked(true); } else { alert("Galat Password! Sirf Malik ko pata hai."); } }} style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:13, border:'none', borderRadius:10, fontWeight:800, marginTop:12}}>Unlock Dashboard 🔓</button>
          <p style={{fontSize:11, marginTop:12, color:'#999'}}>Password bhul gaye? Malik se sampark karein.<br/>WhatsApp: 9000000001</p>
          <a href="/" style={{display:'block', marginTop:12, fontSize:12, color:'#0F1F1A'}}>← Back to Website</a>
        </div>
      </div>
    )
  }

  // Ye data baad me Database se aayega, abhi demo ke liye hai
  const stats = { revenue: 45230, orders: 128, products: 8, profit: 18540, gst: 6890, stock: 125, sold: 74, low: 2 };
  const lowProducts = [
    {name:"British India 1/12 Anna 1928", stock:2, price:199},
    {name:"India 100 Rs Fancy 786 Note", stock:5, price:1990},
  ];
  const recentOrders = [
    {id:"#VC-1001", customer:"Rahul S. - Jaipur", item:"1 Rupee 2010", total:"₹317.27", status:"Completed", pay:"UPI"},
    {id:"#VC-1002", customer:"John D. - USA", item:"USA 1 Dollar 1979", total:"$12.50", status:"Pending", pay:"International Card"},
    {id:"#VC-1003", customer:"Priya M. - Delhi", item:"Fancy 786 Note", total:"₹2,398.20", status:"Shipped", pay:"NetBanking"},
  ];

  return (
    <div style={{fontFamily:'Arial', background:'#F6F7F9', minHeight:'100vh', padding:16}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0F1F1A', color:'#fff', padding:'14px 18px', borderRadius:14}}>
        <div><b style={{fontSize:20}}>VINTAGE<span style={{color:'#C9A227'}}>CURENCY</span></b><div style={{fontSize:11, opacity:.7}}>Admin Panel • Owner Only • 🔓 Unlocked</div></div>
        <button onClick={()=>setUnlocked(false)} style={{background:'#C9A227', border:'none', padding:'8px 14px', borderRadius:8, fontWeight:700}}>Lock 🔒</button>
      </header>

      <div style={{display:'flex', gap:8, marginTop:14, overflowX:'auto'}}>
        {["Dashboard","Orders","Products","Payments","Reports"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:'9px 18px', borderRadius:20, border:'none', background:tab===t?'#0F1F1A':'#fff', color:tab===t?'#fff':'#111', fontWeight:700, whiteSpace:'nowrap'}}>{t}</button>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, marginTop:14}}>
        <div style={{background:'#fff', padding:16, borderRadius:14}}><small>Total Revenue</small><h2>₹{stats.revenue.toLocaleString()}</h2><small style={{color:'green'}}>▲ 12% This Month</small></div>
        <div style={{background:'#fff', padding:16, borderRadius:14}}><small>Net Profit (Sale - Cost - Expense)</small><h2 style={{color:'green'}}>₹{stats.profit.toLocaleString()}</h2><small>Profit Margin: 41%</small></div>
        <div style={{background:'#fff', padding:16, borderRadius:14}}><small>Total Orders</small><h2>{stats.orders}</h2><small>Pending: 3 | Completed: 115</small></div>
        <div style={{background:'#fff', padding:16, borderRadius:14}}><small>GST Collected</small><h2>₹{stats.gst.toLocaleString()}</h2><small>18% GST • Export: 0% GST</small></div>
        <div style={{background:'#fff', padding:16, borderRadius:14}}><small>Total Products</small><h2>{stats.products} / 200</h2><small>Stock Bacha: {stats.stock} | Sold: {stats.sold}</small></div>
        <div style={{background:'#FFEBEB', padding:16, borderRadius:14, border:'1px solid #FFB0B0'}}><small>⚠️ Low Stock Alert</small><h2 style={{color:'red'}}>{stats.low} Products</h2><small>Turant stock bharo!</small></div>
      </div>

      <div style={{background:'#fff', padding:18, borderRadius:14, marginTop:14}}>
        <h3>📊 Sales Graph - Last 6 Months</h3>
        <div style={{display:'flex', alignItems:'flex-end', gap:10, height:120, marginTop:14}}>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:40, background:'#E0E0E0', borderRadius:8}}></div><small>Jul</small></div>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:60, background:'#C9A227', borderRadius:8}}></div><small>Aug</small></div>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:50, background:'#E0E0E0', borderRadius:8}}></div><small>Sep</small></div>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:80, background:'#0F1F1A', borderRadius:8}}></div><small>Oct</small></div>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:95, background:'#1B7A43', borderRadius:8}}></div><small>Nov</small></div>
          <div style={{flex:1, textAlign:'center'}}><div style={{height:110, background:'#C9A227', borderRadius:8}}></div><small>Dec</small></div>
        </div>
        <p style={{fontSize:12, marginTop:8}}>Dec me sabse zyada sale hui - ₹12,400</p>
      </div>

      <div style={{background:'#fff', padding:18, borderRadius:14, marginTop:14}}>
        <h3>💳 Payment Methods - All Active</h3>
        <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:10, marginTop:10, fontSize:13}}>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>📱 <b>UPI</b><br/>GPay / PhonePe / Paytm<br/><small style={{color:'green'}}>● Active</small></div>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>💳 <b>Debit / Credit Card</b><br/>Visa / Mastercard / RuPay<br/><small style={{color:'green'}}>● Active</small></div>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>🏦 <b>NetBanking</b><br/>All Indian Banks<br/><small style={{color:'green'}}>● Active</small></div>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>🌍 <b>International Card</b><br/>USD / EUR / GBP / AUD / CAD<br/><small style={{color:'green'}}>● Active</small></div>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>🅿️ <b>PayPal</b><br/>International Buyers<br/><small style={{color:'orange'}}>● Setup Pending - API Key Chahiye</small></div>
          <div style={{border:'1px solid #eee', padding:12, borderRadius:10}}>🚚 <b>Cash On Delivery</b><br/>India Only<br/><small style={{color:'green'}}>● Active</small></div>
        </div>
      </div>

      <div style={{background:'#fff', padding:18, borderRadius:14, marginTop:14}}>
        <h3>📦 Recent Orders</h3>
        {recentOrders.map(o=>(
          <div key={o.id} style={{display:'flex', justifyContent:'space-between', borderBottom:'1px solid #eee', padding:'10px 0', fontSize:13}}>
            <div><b>{o.id}</b><br/><small>{o.customer} • {o.item}</small></div>
            <div style={{textAlign:'right'}}><b>{o.total}</b><br/><small>{o.pay} • {o.status}</small></div>
          </div>
        ))}
        <div style={{display:'flex', gap:8, marginTop:12}}><button style={{flex:1, background:'#0F1F1A', color:'#fff', padding:10, border:'none', borderRadius:8, fontWeight:700}}>Download Excel Report</button><button style={{flex:1, background:'#fff', border:'1px solid #ddd', padding:10, borderRadius:8, fontWeight:700}}>Download PDF Invoice</button></div>
      </div>

      <div style={{background:'#FFEBEB', padding:18, borderRadius:14, marginTop:14, border:'1px solid #FFB0B0'}}>
        <h3>⚠️ Low Stock Products</h3>
        {lowProducts.map(p=>(<p key={p.name} style={{fontSize:13, marginTop:6}}>{p.name} - Sirf {p.stock} bache • ₹{p.price} • <b>Reorder Karo</b></p>))}
      </div>

      <div style={{background:'#fff', padding:18, borderRadius:14, marginTop:14}}>
        <h3>➕ Add New Product (200 Tak)</h3>
        <input placeholder="Product Name" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <input placeholder="SKU - VC-009" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <input placeholder="Country / Year / Denomination" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <input placeholder="Purchase Price (Cost) - Profit ke liye" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <input placeholder="Selling Price" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <input placeholder="Stock Qty" style={{display:'block', width:'100%', padding:10, margin:'6px 0', border:'1px solid #ddd', borderRadius:8}} />
        <button style={{width:'100%', background:'#1B7A43', color:'#fff', padding:12, border:'none', borderRadius:10, fontWeight:800}}>Save Product</button>
      </div>
      <p style={{textAlign:'center', fontSize:11, marginTop:14, opacity:.6}}>Vintagecurency Admin • Secure • GST + Profit + Stock + Payment Reports</p>
    </div>
  )
}
