export default function Admin(){
  return (
    <div style={{padding:20, fontFamily:'Arial', maxWidth:900, margin:'auto'}}>
      <h1>Admin Dashboard - Vintagecurency</h1>
      <div style={{display:'flex', gap:10, flexWrap:'wrap', marginTop:16}}>
        <div style={{flex:1, minWidth:150, border:'1px solid #eee', padding:16, borderRadius:12}}><b>Rs 0</b><br/>Total Revenue</div>
        <div style={{flex:1, minWidth:150, border:'1px solid #eee', padding:16, borderRadius:12}}><b>0</b><br/>Total Orders</div>
        <div style={{flex:1, minWidth:150, border:'1px solid #eee', padding:16, borderRadius:12}}><b>4</b><br/>Total Products</div>
        <div style={{flex:1, minWidth:150, border:'1px solid #eee', padding:16, borderRadius:12}}><b>Rs 0</b><br/>Net Profit</div>
      </div>
      <div style={{marginTop:20, border:'1px solid #eee', padding:16, borderRadius:12}}>
        <h3>Add New Product</h3>
        <input placeholder="Product Name" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <input placeholder="SKU - VC-COIN-001" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <input placeholder="Country" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <input placeholder="Purchase Price" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <input placeholder="Selling Price" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <input placeholder="Stock Qty" style={{display:'block', width:'100%', padding:10, margin:'6px 0'}} />
        <button style={{background:'#1B7A43', color:'#fff', padding:12, border:'none', borderRadius:10, fontWeight:800}}>Save Product</button>
      </div>
    </div>
  )
                                            }
