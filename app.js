const DEFAULT_PRODUCTS = [
 {id:"sb-001",name:"Essential Oversized Tee",category:"Men",price:2490,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",description:"A relaxed everyday essential."},
 {id:"sb-002",name:"Classic Linen Shirt",category:"Men",price:3990,tag:"NEW",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",description:"Lightweight comfort with a clean finish."},
 {id:"sb-003",name:"Minimal Everyday Hoodie",category:"Men",price:4590,tag:"",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",description:"Your new off-duty favourite."},
 {id:"sb-004",name:"Relaxed Fit Trousers",category:"Women",price:4290,tag:"",image:"https://images.unsplash.com/photo-1506629905607-d9b297d7e6d8?auto=format&fit=crop&w=900&q=85",description:"Easy movement, considered shape."},
 {id:"sb-005",name:"Everyday Tote",category:"Accessories",price:1890,tag:"",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",description:"Carry the day with you."},
 {id:"sb-006",name:"Modern Streetwear Set",category:"Women",price:5490,tag:"NEW",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",description:"A confident, easy-to-style look."},
 {id:"sb-007",name:"Premium Cotton Polo",category:"Men",price:3290,tag:"",image:"https://images.unsplash.com/photo-1625910513413-5fc45e7d5f5f?auto=format&fit=crop&w=900&q=85",description:"A refined wardrobe staple."},
 {id:"sb-008",name:"Everyday Crossbody",category:"Accessories",price:2790,tag:"",image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",description:"A compact everyday companion."}
];
const $ = s => document.querySelector(s);
const money = n => `${window.STORE_CONFIG?.currency || "PKR"} ${Number(n).toLocaleString("en-PK")}`;
const read = (key, fallback) => { try { const x=localStorage.getItem(key); return x?JSON.parse(x):fallback; } catch { return fallback; } };
const getProducts = () => read("sb_products", DEFAULT_PRODUCTS);
const getCart = () => read("sb_cart", []);
function save(key,value){localStorage.setItem(key,JSON.stringify(value));}
function toast(message){const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100);}
let activeCategory="All", query="";
function renderProducts(){
 const grid=$("#productGrid"); if(!grid)return;
 let items=getProducts().filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(query)));
 const sort=$("#sortSelect")?.value||"featured";
 if(sort==="low")items.sort((a,b)=>a.price-b.price); if(sort==="high")items.sort((a,b)=>b.price-a.price); if(sort==="new")items.reverse();
 grid.innerHTML=items.map(p=>`<article class="product-card"><div class="product-image"><img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy" onerror="this.src='https://placehold.co/700x900/e8e5de/171714?text=Sheikh+Bros'">${p.tag?`<span class="product-tag">${escapeHTML(p.tag)}</span>`:""}<button class="quick-add" data-add="${escapeAttr(p.id)}">ADD TO BAG +</button></div><div class="product-info"><div class="product-meta"><div><h3 class="product-name">${escapeHTML(p.name)}</h3><span class="product-category">${escapeHTML(p.category.toUpperCase())}</span></div><span class="product-price">${money(p.price)}</span></div></div></article>`).join("");
 $("#emptyState").hidden=items.length>0;
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s=""){return escapeHTML(s);}
function addToCart(id){const p=getProducts().find(x=>x.id===id);if(!p)return;let c=getCart();const found=c.find(x=>x.id===id);if(found)found.qty++;else c.push({id,qty:1});save("sb_cart",c);renderCart();toast("Added to your bag");}
function updateQty(id,delta){let c=getCart().map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0);save("sb_cart",c);renderCart();}
function removeItem(id){save("sb_cart",getCart().filter(x=>x.id!==id));renderCart();}
function renderCart(){
 const c=getCart(), products=getProducts(), count=c.reduce((n,x)=>n+x.qty,0);
 if($("#cartCount"))$("#cartCount").textContent=count;
 if($("#drawerCount"))$("#drawerCount").textContent=`(${count})`;
 const lines=c.map(x=>({...x,product:products.find(p=>p.id===x.id)})).filter(x=>x.product);
 if($("#cartItems"))$("#cartItems").innerHTML=lines.length?lines.map(x=>`<div class="cart-line"><img src="${escapeAttr(x.product.image)}" alt=""><div><h3>${escapeHTML(x.product.name)}</h3><p>${money(x.product.price)}</p><div class="qty-controls"><button data-qty="${x.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${x.id}">REMOVE</button></div>`).join(""):'<p style="padding:35px 0;color:#777;font-size:12px">Your bag is currently empty.</p>';
 const total=lines.reduce((n,x)=>n+x.product.price*x.qty,0);if($("#cartSubtotal"))$("#cartSubtotal").textContent=money(total);
}
function openCart(){ $("#overlay").classList.add("open");$("#cartDrawer").classList.add("open");}
function closeCart(){ $("#overlay").classList.remove("open");$("#cartDrawer").classList.remove("open");}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);
 const qty=e.target.closest("[data-qty]");if(qty)updateQty(qty.dataset.qty,Number(qty.dataset.delta));
 const rem=e.target.closest("[data-remove]");if(rem)removeItem(rem.dataset.remove);
 const cat=e.target.closest("[data-category-link]");if(cat){activeCategory=cat.dataset.categoryLink;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));renderProducts();}
});
$("#filters")?.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#sortSelect")?.addEventListener("change",renderProducts);
$("#cartOpen")?.addEventListener("click",openCart);$("#cartClose")?.addEventListener("click",closeCart);$("#overlay")?.addEventListener("click",closeCart);
$("#searchToggle")?.addEventListener("click",()=>{$("#searchPanel").classList.toggle("open");$("#searchInput").focus();});
$("#searchClose")?.addEventListener("click",()=>$("#searchPanel").classList.remove("open"));
$("#searchInput")?.addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();renderProducts();document.querySelector("#shop").scrollIntoView({behavior:"smooth"});});
$("#menuToggle")?.addEventListener("click",()=>$("#mobileNav").classList.toggle("open"));
$("#checkoutBtn")?.addEventListener("click",()=>{
 const c=getCart(), ps=getProducts();if(!c.length){toast("Your bag is empty");return;}
 const lines=c.map(x=>{const p=ps.find(y=>y.id===x.id);return p?`${p.name} x ${x.qty} — ${money(p.price*x.qty)}`:null;}).filter(Boolean);
 const total=c.reduce((n,x)=>{const p=ps.find(y=>y.id===x.id);return n+(p?p.price*x.qty:0)},0);
 const msg=`Hello Sheikh Bros! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery charges and payment details.`;
 const number=window.STORE_CONFIG?.whatsappNumber||"";
 if(!number||number==="923001234567"){toast("Set your WhatsApp number in config.js first");return;}
 window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
$("#socialLink")?.setAttribute("href",window.STORE_CONFIG?.instagramUrl||"#");
$("#year")&&($("#year").textContent=new Date().getFullYear());
renderProducts();renderCart();
