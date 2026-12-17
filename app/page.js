export default function Home(){
  return (
    <div style={{fontFamily:'Arial', maxWidth:1100, margin:'auto', padding:16}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>VINTAGE<span style={{color:'#C9A227'}}>CURENCY</span></h1>
        <button style={{background:'#0F1F1A', color:'#fff', padding:'10px 18px', borderRadius:20}}>Cart (0)</button>
      </header>
      <div style={{background:'#0F1F1A', color:'#fff', padding:40, borderRadius:16, marginTop:20, textAlign:'center'}}>
        <h2 style={{fontSize:32}}>Rare Coins & Banknotes<br/><span style={{color:'#C9A227'}}>From Around The World</span></h2>
        <p>100% Authentic | GST Invoice | Worldwide Shipping</p>
        <button style={{background:'#C9A227', padding:'12px 24px', borderRadius:25, fontWeight:800}}>Shop Best Sellers</button>
      </div>
      <h2 style={{marginTop:24}}>Best Sellers</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, marginTop:12}}>
        <div style={{border:'1px solid #eee', borderRadius:14, padding:12}}><b>India 1 Rupee 2010</b><br/><small>India - 2010 - Rare</small><br/><b>Rs 27.50</b><br/><button style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:10, borderRadius:8, marginTop:8}}>Add to Cart</button></div>
        <div style={{border:'1px solid #eee', borderRadius:14, padding:12}}><b>100 Rs Fancy 786 Note</b><br/><small>India - 2021 - Very Rare</small><br/><b>Rs 1990</b><br/><button style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:10, borderRadius:8, marginTop:8}}>Add to Cart</button></div>
        <div style={{border:'1px solid #eee', borderRadius:14, padding:12}}><b>British 1/12 Anna 1928</b><br/><small>British India - 1928 - Very Rare</small><br/><b>Rs 199</b><br/><button style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:10, borderRadius:8, marginTop:8}}>Add to Cart</button></div>
        <div style={{border:'1px solid #eee', borderRadius:14, padding:12}}><b>120 Coins Album</b><br/><small>Album - Premium</small><br/><b>Rs 499</b><br/><button style={{width:'100%', background:'#0F1F1A', color:'#fff', padding:10, borderRadius:8, marginTop:8}}>Add to Cart</button></div>
      </div>
      <footer style={{textAlign:'center', marginTop:30, padding:20, background:'#0F1F1A', color:'#fff', borderRadius:14}}>Vintagecurency © 2026 | WhatsApp: 9000000001</footer>
    </div>
  )
  }
