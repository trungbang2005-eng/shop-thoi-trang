let cart = []; let total = 0;

function formatVND(n){
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "₫";
}

function addToCart(name, price){
  cart.push({name, price});
  total += price;
  renderCart();
}

function renderCart(){
  const ul = document.getElementById('cart-items');
  ul.innerHTML = '';
  cart.forEach((item, idx) => {
    const li = document.createElement('li');
    li.textContent = item.name + ' - ' + formatVND(item.price);
    // add remove button
    const btn = document.createElement('button');
    btn.textContent = 'X';
    btn.style.marginLeft = '8px';
    btn.style.background = 'transparent';
    btn.style.color = '#aa0000';
    btn.style.border = 'none';
    btn.style.cursor = 'pointer';
    btn.onclick = () => removeItem(idx);
    li.appendChild(btn);
    ul.appendChild(li);
  });
  document.getElementById('total').textContent = 'Tổng: ' + formatVND(total);
}

function removeItem(index){
  if(index >= 0 && index < cart.length){
    total -= cart[index].price;
    cart.splice(index,1);
    renderCart();
  }
}

function clearCart(){
  cart = [];
  total = 0;
  renderCart();
}

// initialize
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});
