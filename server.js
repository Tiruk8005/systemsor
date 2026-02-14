const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const ordersFile = 'orders.json';
if(!fs.existsSync(ordersFile)){
    fs.writeFileSync(ordersFile, JSON.stringify([]));
}

// استلام الطلب
app.post('/api/orders', (req,res)=>{
    const { user, products } = req.body;
    const orderNumber = Math.floor(Math.random()*1000000);
    const newOrder = { orderNumber, user, products, date: new Date() };

    const orders = JSON.parse(fs.readFileSync(ordersFile));
    orders.push(newOrder);
    fs.writeFileSync(ordersFile, JSON.stringify(orders,null,2));

    res.json({ success:true, orderNumber });
});

// عرض الطلبات
app.get('/api/orders', (req,res)=>{
    const orders = JSON.parse(fs.readFileSync(ordersFile));
    res.json(orders);
});

app.listen(PORT, ()=>console.log(`Orders server running on http://localhost:${PORT}`));