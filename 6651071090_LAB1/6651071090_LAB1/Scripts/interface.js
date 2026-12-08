'use strict';
(() => {
  const translations = new Map();
  const phrases = `Trang chủ|Home
Thực đơn|Menu
Chuyện bếp|Kitchen journal
Liên hệ|Contact
Giỏ|Cart
Giỏ hàng|Shopping cart
Đăng nhập|Sign in
Đăng xuất|Sign out
Tài khoản|Account
Mật khẩu|Password
Đóng|Close
Ngôn ngữ|Language
Điều hướng chính|Main navigation
Tài khoản dùng thử cho bài LAB|Demo account for this coursework
Đã đăng nhập bằng tài khoản dùng thử.|You are signed in with the demo account.
Email hoặc mật khẩu chưa đúng.|Incorrect email or password.
Không thể lưu phiên đăng nhập trên trình duyệt này.|This browser could not save your session.
Liên hệ tiệm|Contact the shop
Ghé tiệm hoặc đặt bánh|Visit the shop or place an order
Điện thoại|Phone
Địa chỉ|Address
451 Lê Văn Việt, phường Tăng Nhơn Phú, TP.HCM|451 Lê Văn Việt, Tăng Nhơn Phú Ward, Ho Chi Minh City
Chưa có tài khoản?|New customer?
Tạo tài khoản mới|Create a new account
Tạo tài khoản|Create account
Tài khoản được lưu trên trình duyệt này.|Your account is saved in this browser.
Mật khẩu (ít nhất 8 ký tự)|Password (at least 8 characters)
Nhập lại mật khẩu|Confirm password
Quay lại đăng nhập|Back to sign in
Mật khẩu cần ít nhất 8 ký tự.|Use at least 8 characters for your password.
Hai mật khẩu chưa khớp.|The passwords do not match.
Email này đã có tài khoản.|An account already uses this email.
Trình duyệt chưa thể lưu tài khoản. Hãy mở bằng Live Server.|Your browser could not save the account. Open the project with Live Server.
Tạo tài khoản thành công. Bạn có thể đăng nhập ngay.|Account created. You can now sign in.
Bạn có thể gọi hoặc gửi email cho tiệm để hỏi về món và cách đặt bánh.|Call or email us for menu details and ordering information.
Biểu mẫu thực hành lưu lời nhắn trên trình duyệt của bạn.|This demo form saves your message in your browser.
Họ tên|Full name
Lời nhắn|Message
Lưu lời nhắn|Save message
Đã lưu lời nhắn trên thiết bị này.|Message saved on this device.
Vui lòng điền họ tên và nội dung.|Please enter your name and message.
Tiệm bánh mì Việt|Vietnamese banh mi shop
Bánh mì nóng, giòn từng miếng.|Fresh banh mi, crisp in every bite.
Từ ổ đặc biệt Sài Gòn đến bánh que cay Hải Phòng, chọn vị bạn thích trong thực đơn 12 món của tiệm.|From the Saigon Special to spicy Hai Phong breadsticks, explore all twelve dishes on our menu.
Khám phá thực đơn|Explore the menu
Khám phá thực đơn ↗|Explore the menu ↗
Xem bánh mì đặc biệt Sài Gòn|View the Saigon Special
Món nổi bật|Shop favourites
Xem tất cả ↗|View all ↗
Món ngon mỗi ngày|Fresh every day
Tìm món|Find a dish
Nhập tên bánh mì…|Search the menu…
Nhóm món|Category
Tất cả|All
Sắp xếp|Sort by
Mặc định|Featured
Giá tăng dần|Price: low to high
Giá giảm dần|Price: high to low
Truyền thống|Classics
Nhân nóng|Hot fillings
Đặc sản vùng miền|Regional favourites
Chưa tìm thấy món. Hãy thử từ khóa hoặc nhóm món khác.|No dishes found. Try another search or category.
Không tìm thấy món|Dish not found
Chi tiết món|Dish details
Mỗi phần có thể chọn thêm nhân với giá 8.000 ₫.|Add extra filling to any serving for ₫8,000.
Khẩu phần|Serving
Tiêu chuẩn|Standard
Thêm nhân|Extra filling
Thêm nhân (+8.000 ₫)|Extra filling (+₫8,000)
Số lượng|Quantity
Thêm vào giỏ|Add to cart
Xem giỏ hàng →|View cart →
Cùng nhóm món|More from this category
Tối đa 99 phần cùng loại.|You can order up to 99 of the same item.
Đã thêm món vào giỏ.|Added to cart.
Giỏ hàng đang trống|Your cart is empty
Đơn của bạn|Your order
Giao hàng|Delivery
Miễn phí|Free
Tổng cộng|Total
Tiến hành thanh toán|Proceed to checkout
Xóa|Remove
Tiếp tục chọn món|Continue shopping
Số lượng từ 1 đến 99.|Choose a quantity between 1 and 99.
Đặt món|Place an order
Thanh toán|Checkout
Thông tin giao hàng|Delivery details
Người nhận|Recipient
Số điện thoại|Phone number
Số di động 10 chữ số|10-digit mobile number
Địa chỉ giao hàng|Delivery address
Thanh toán khi nhận hàng (COD). Đây là đơn mô phỏng cho bài thực hành.|Cash on delivery. This is a demo order for coursework.
Xác nhận đặt món|Confirm order
Vui lòng nhập địa chỉ giao hàng.|Please enter your delivery address.
Đã ghi nhận đơn mô phỏng|Demo order confirmed
Cảm ơn bạn!|Thank you!
Mã đơn|Order number
Tổng thanh toán khi nhận hàng:|Total due on delivery:
Trở về thực đơn|Back to menu
Chuyện món|Food stories
Góc vùng miền|Regional food
Bài viết|Article
Xem món trong bài|View the featured dish
Không tìm thấy bài viết|Article not found
Trình duyệt chưa cho phép lưu dữ liệu.|Your browser could not save the data.`;
  for (const line of phrases.split('\n')) {
    const [vi,en] = line.split('|');
    translations.set(vi,en);
  }
  window.menuEnglish = [
    ['Saigon Special','Cold cuts, pork roll, pâté, pickles and coriander.'],
    ['Vietnamese pork roll','Sliced pork roll, cucumber, coriander and soy sauce.'],
    ['Fried egg','Fried egg with pepper, cucumber and soy dressing.'],
    ['Shredded pork skin','Shredded pork skin with toasted rice powder, pickled carrot and sweet-and-sour fish sauce.'],
    ['Crispy roast pork','Roast pork with crisp crackling, cucumber, herbs and a savoury sauce.'],
    ['Lemongrass grilled pork','Grilled lemongrass pork with coriander and pickles.'],
    ['Meatballs in tomato sauce','Tender pork meatballs with tomato sauce, spring onion and pepper.'],
    ['Beef in betel leaves','Grilled beef wrapped in betel leaves, roasted peanuts and pickles.'],
    ['Hai Phong spicy breadsticks','Two slim pâté-filled baguettes with chi chuong chilli sauce.'],
    ['Da Lat meatball broth','A crusty baguette served alongside a hot bowl of meatball broth.'],
    ['Nha Trang fish cake','Fried fish cake with cucumber, fresh herbs and chilli sauce.'],
    ['Hoi An mixed banh mi','Char siu pork, pâté, fresh herbs and a rich sauce.']
  ];
  products.forEach((p,i)=>{
    translations.set(p.name,menuEnglish[i][0]);
    translations.set(p.description,menuEnglish[i][1]);
  });
  const stories = [
    ['Inside a Saigon banh mi','Soft pork roll, cool cucumber and a crisp crust bring three textures to each bite.',"At Tuyên bán banhmi’s, a thin layer of pâté goes on before the cold cuts and pork roll, carrying its richness from end to end.",'We drain the pickles before adding them. A few sprigs of coriander go in last, so you smell the fresh herbs as you open the wrapper.'],
    ['A hot baguette with meatball broth','Part of the pleasure of Da Lat meatballs is tearing off the first piece of bread.','Each serving comes with a baguette and a separate bowl of broth and meatballs. Tear off a piece, dip the soft centre in the broth and eat it with a meatball.','Add chilli a little at a time. Keep the rest of the bread out of the broth until you are ready to eat so it stays crisp.'],
    ['Why pair breadsticks with chi chuong?','These slim breadsticks let the pâté and chilli sauce shine.','Each serving contains two breadsticks with thin, crisp crusts and a layer of pâté running through the middle.','The chilli sauce comes on the side. Dip one end lightly to taste its heat alongside the rich pâté.']
  ];
  articles.forEach((a,i)=>[a.title,a.intro,...a.body].forEach((v,j)=>translations.set(v,stories[i][j])));
  const langControl=document.querySelector('#language');
  let language='vi';
  try {language=localStorage.getItem('banhmis-language')==='en'?'en':'vi';} catch {}
  const originals=new WeakMap();
  function english(value){
    if(translations.has(value))return translations.get(value);
    if(/^\d+ món$/.test(value)){const n=parseInt(value);return n+(n===1?' dish':' dishes');}
    return value.split(/( · | × |← |\/phần|Số lượng )/).map(part=>part==='/phần'?'/serving':part==='Số lượng '?'Quantity: ':translations.get(part)??part).join('');
  }
  function setTranslation(node,key,current,set){
    const cache=originals.get(node)||{};
    const original=cache[key]?.shown===current?cache[key].original:current;
    const shown=language==='vi'?original:original.replace(/^(\s*)([\s\S]*?)(\s*)$/,(_,a,b,c)=>a+english(b)+c);
    cache[key]={original,shown};
    originals.set(node,cache);
    if(current!==shown)set(shown);
  }
  function translate(node){
    if(node.nodeType===3){
      if(node.parentElement?.closest('script,style,textarea'))return;
      setTranslation(node,'text',node.data,s=>node.data=s);
    }else if(node.nodeType===1 && !node.matches('script,style,textarea')){
      for(const attr of ['aria-label','placeholder','alt']){
        if(node.hasAttribute(attr))setTranslation(node,attr,node.getAttribute(attr),v=>node.setAttribute(attr,v));
      }
      for(const child of node.childNodes)translate(child);
    }
  }
  const originalTitle=document.title;
  function applyLanguage(){
    langControl.value=language;
    document.documentElement.lang=language;
    document.title=language==='vi'?originalTitle:english(originalTitle);
    translate(document.body);
  }
  langControl.onchange=()=>{
    language=langControl.value;
    try{localStorage.setItem('banhmis-language',language);}catch{}
    applyLanguage();
  };
  const dialog=document.querySelector('#account-dialog'), trigger=document.querySelector('#account-button');
  const form=document.querySelector('#signin'), signed=document.querySelector('#signed-in');
  const error=document.querySelector('#account-error');
  const signup = document.querySelector('#signup');
  const prompt = document.querySelector('#signup-prompt');
  const status = document.querySelector('#auth-status');
  const signupError = document.querySelector('#signup-error');
  const sessionKey = 'banhmis-demo-session';
  const demoEmail = 'demo@example.com';
  let database;
  function openCustomers() {
    if (!database) database = new Promise((resolve, reject) => {
      const request = indexedDB.open('banhmis-customers', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('customers', {keyPath:'email'});
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    }).catch(err => {database = null; throw err;});
    return database;
  }
  async function customerRecord(email, newRecord) {
    const db = await openCustomers();
    return new Promise((resolve,reject) => {
      const tx = db.transaction('customers', newRecord ? 'readwrite' : 'readonly');
      const store = tx.objectStore('customers');
      const request = newRecord ? store.add(newRecord) : store.get(email);
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error || request.error);
    });
  }
  async function passwordHash(password,salt) {
    const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
    const bits = await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},key,256);
    return Array.from(new Uint8Array(bits),byte=>byte.toString(16).padStart(2,'0')).join('');
  }
  function accountView(registering=false) {
    let email='';
    try {email=sessionStorage.getItem(sessionKey)||'';} catch {}
    if(email==='active') email=demoEmail;
    form.hidden=Boolean(email)||registering;
    signup.hidden=Boolean(email)||!registering;
    prompt.hidden=form.hidden;
    signed.hidden=!email;
    trigger.textContent=email?'Tài khoản':'Đăng nhập';
    document.querySelector('#signed-email').textContent=email;
    document.querySelector('#account-title').textContent=registering?'Tạo tài khoản mới':trigger.textContent;
    error.textContent=signupError.textContent=status.textContent='';
    translate(trigger);translate(dialog);
  }
  trigger.onclick=()=>{accountView();dialog.showModal();};
  document.querySelector('#close-account').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{form.reset();signup.reset();});
  document.querySelector('#open-signup').onclick=()=>{form.reset();accountView(true);signup.elements.email.focus();};
  document.querySelector('#back-signin').onclick=()=>{signup.reset();accountView();form.elements.email.focus();};
  signup.onsubmit=async event=>{
    event.preventDefault();
    const email=signup.elements.email.value.trim().toLowerCase();
    const password=signup.elements.password.value;
    signupError.textContent='';
    if(password.length<8){signupError.textContent='Mật khẩu cần ít nhất 8 ký tự.';return;}
    if(password!==signup.elements.confirm.value){signupError.textContent='Hai mật khẩu chưa khớp.';return;}
    if(email===demoEmail){signupError.textContent='Email này đã có tài khoản.';return;}
    const submit=signup.querySelector('button:not([type])');
    submit.disabled=true;
    try {
      const salt=crypto.getRandomValues(new Uint8Array(16));
      const hash=await passwordHash(password,salt);
      await customerRecord(email,{email,salt,hash});
      signup.reset();accountView();form.elements.email.value=email;
      status.textContent='Tạo tài khoản thành công. Bạn có thể đăng nhập ngay.';
      form.elements.password.focus();
    } catch(err) {
      signupError.textContent=err.name==='ConstraintError'?'Email này đã có tài khoản.':'Trình duyệt chưa thể lưu tài khoản. Hãy mở bằng Live Server.';
    } finally {submit.disabled=false;}
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    const email=form.elements.email.value.trim().toLowerCase();
    const password=form.elements.password.value;
    const submit=form.querySelector('button');
    submit.disabled=true;
    error.textContent=status.textContent='';
    try {
      let valid=email===demoEmail && password==='Banhmi123';
      if(email!==demoEmail){
        const customer=await customerRecord(email);
        valid=Boolean(customer && await passwordHash(password,customer.salt)===customer.hash);
      }
      if(!valid){error.textContent='Email hoặc mật khẩu chưa đúng.';return;}
      sessionStorage.setItem(sessionKey,email);
      form.reset();accountView();dialog.close();
    } catch {error.textContent='Không thể lưu phiên đăng nhập trên trình duyệt này.';}
    finally {submit.disabled=false;}
  };
  document.querySelector('#signout').onclick=()=>{sessionStorage.removeItem(sessionKey);accountView();dialog.close();};

  accountView();applyLanguage();
  new MutationObserver(records=>{
    for(const r of records){
      if(r.type==='characterData')translate(r.target);
      else for(const added of r.addedNodes)translate(added);
    }
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
