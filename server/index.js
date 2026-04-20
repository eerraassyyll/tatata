const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// ============= MIDDLEWARE =============
app.use(cors());
app.use(express.json());

// ============= PATHS & DATA STORAGE =============
const productsPath = path.join(__dirname, 'data', 'products.json');
const usersPath = path.join(__dirname, 'data', 'users.json');
const ordersPath = path.join(__dirname, 'data', 'orders.json');

// Инициализируем файлы данных если их нет
function initDataFiles() {
  if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(ordersPath)) {
    fs.writeFileSync(ordersPath, JSON.stringify([], null, 2));
  }
}

function readJSON(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.error(`Ошибка чтения ${filePath}:`, err);
    return [];
  }
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Ошибка записи ${filePath}:`, err);
    return false;
  }
}

initDataFiles();

// ============= PRODUCTS ROUTES =============

// Получить все товары с фильтрацией и поиском
app.get('/api/products', (req, res) => {
  try {
    const products = readJSON(productsPath);
    const { category, search, sort } = req.query;

    let filtered = products;

    // Фильтр по категории
    if (category) {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Поиск по названию и описанию
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    // Сортировка
    if (sort === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    res.json({ success: true, data: filtered });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Получить одиночный товар по ID
app.get('/api/products/:id', (req, res) => {
  try {
    const products = readJSON(productsPath);
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Товар не найден' });
    }

    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Получить уникальные категории
app.get('/api/categories', (req, res) => {
  try {
    const products = readJSON(productsPath);
    const categories = [...new Set(products.map(p => p.category))];
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// ============= USER ROUTES (Имитация аутентификации) =============

// Регистрация пользователя
app.post('/api/auth/register', (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ success: false, message: 'Заполните все поля' });
    }

    const users = readJSON(usersPath);
    
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ success: false, message: 'Пользователь уже существует' });
    }

    const newUser = {
      id: Date.now(),
      email,
      password, // В реальности: хешировать пароль!
      name,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeJSON(usersPath, users);

    res.status(201).json({ 
      success: true, 
      message: 'Регистрация успешна',
      user: { id: newUser.id, email: newUser.email, name: newUser.name }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Вход пользователя
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email и пароль обязательны' });
    }

    const users = readJSON(usersPath);
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ success: false, message: 'Неверные учетные данные' });
    }

    res.json({ 
      success: true, 
      message: 'Вход успешен',
      user: { id: user.id, email: user.email, name: user.name }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// ============= ORDERS ROUTES =============

// Создать новый заказ
app.post('/api/orders', (req, res) => {
  try {
    const { userId, items, totalPrice, customerInfo } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Корзина пуста' });
    }

    if (!customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      return res.status(400).json({ success: false, message: 'Заполните информацию покупателя' });
    }

    const orders = readJSON(ordersPath);
    
    const newOrder = {
      id: `ORD-${Date.now()}`,
      userId: userId || null,
      items,
      totalPrice,
      customerInfo,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.push(newOrder);
    writeJSON(ordersPath, orders);

    res.status(201).json({ 
      success: true,
      message: 'Заказ успешно оформлен!',
      order: newOrder
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка при создании заказа' });
  }
});

// Получить заказы пользователя
app.get('/api/orders/:userId', (req, res) => {
  try {
    const orders = readJSON(ordersPath);
    const userOrders = orders.filter(o => o.userId === parseInt(req.params.userId));

    res.json({ success: true, data: userOrders });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Получить детали заказа
app.get('/api/orders/detail/:orderId', (req, res) => {
  try {
    const orders = readJSON(ordersPath);
    const order = orders.find(o => o.id === req.params.orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Заказ не найден' });
    }

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Обновить статус заказа (для админа)
app.patch('/api/orders/:orderId', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Неверный статус' });
    }

    const orders = readJSON(ordersPath);
    const order = orders.find(o => o.id === req.params.orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Заказ не найден' });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();
    writeJSON(ordersPath, orders);

    res.json({ success: true, message: 'Статус заказа обновлен', order });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// ============= ADMIN ROUTES =============

// Получить все заказы (для админа)
app.get('/api/admin/orders', (req, res) => {
  try {
    const orders = readJSON(ordersPath);
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Добавить новый товар (админ)
app.post('/api/admin/products', (req, res) => {
  try {
    const { title, price, description, category, image, rating, reviews } = req.body;

    if (!title || !price || !description || !category || !image) {
      return res.status(400).json({ success: false, message: 'Заполните все обязательные поля' });
    }

    const products = readJSON(productsPath);
    const newProduct = {
      id: Math.max(...products.map(p => p.id), 0) + 1,
      title,
      price: parseFloat(price),
      description,
      category,
      image,
      rating: parseFloat(rating) || 0,
      reviews: parseInt(reviews) || 0
    };

    products.push(newProduct);
    writeJSON(productsPath, products);

    res.status(201).json({ success: true, message: 'Товар добавлен', product: newProduct });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Обновить товар (админ)
app.put('/api/admin/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const updateData = req.body;
    const products = readJSON(productsPath);
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
      return res.status(404).json({ success: false, message: 'Товар не найден' });
    }

    // Обновляем только переданные поля
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        if (key === 'price' || key === 'rating') {
          products[productIndex][key] = parseFloat(updateData[key]);
        } else if (key === 'reviews') {
          products[productIndex][key] = parseInt(updateData[key]);
        } else {
          products[productIndex][key] = updateData[key];
        }
      }
    });

    writeJSON(productsPath, products);

    res.json({ success: true, message: 'Товар обновлен', product: products[productIndex] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// Удалить товар (админ)
app.delete('/api/admin/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const products = readJSON(productsPath);
    const filteredProducts = products.filter(p => p.id !== productId);

    if (filteredProducts.length === products.length) {
      return res.status(404).json({ success: false, message: 'Товар не найден' });
    }

    writeJSON(productsPath, filteredProducts);

    res.json({ success: true, message: 'Товар удален' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
});

// ============= ERROR HANDLER & SERVER START =============

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Маршрут не найден' });
});

app.listen(PORT, () => {
  console.log(`🍰 Сервер Bisquit запущен на http://localhost:${PORT}`);
  console.log(`   📝 Документация API: см. README.md`);
});