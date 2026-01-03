let products = [
  {
    id: 1,
    name: "Ноутбук Dell XPS 13",
    description: "Потужний ультрабук",
    price: 45000,
    category: "electronics",
    inStock: true,
    quantity: 15,
    createdBy: 1,
    createdAt: "2024-01-05T09:00:00Z"
  },
  {
    id: 2,
    name: "Смартфон iPhone 15",
    description: "Флагман Apple",
    price: 55000,
    category: "electronics",
    inStock: true,
    quantity: 25,
    createdBy: 2,
    createdAt: "2024-01-06T10:30:00Z"
  },
  {
    id: 3,
    name: "Футболка чорна",
    description: "Бавовняна футболка",
    price: 800,
    category: "clothing",
    inStock: true,
    quantity: 50,
    createdBy: 1,
    createdAt: "2024-01-07T11:45:00Z"
  }
];

const productModel = {
  getAll: filters => {
    let result = [...products];

    if (filters.category)
      result = result.filter(p => p.category === filters.category);

    if (filters.inStock !== undefined)
      result = result.filter(p => p.inStock === (filters.inStock === 'true'));

    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s)
      );
    }

    if (filters.sort === 'price_asc')
      result.sort((a, b) => a.price - b.price);
    if (filters.sort === 'price_desc')
      result.sort((a, b) => b.price - a.price);

    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const start = (page - 1) * limit;

    return {
      products: result.slice(start, start + limit),
      total: result.length,
      page,
      totalPages: Math.ceil(result.length / limit),
      hasNextPage: start + limit < result.length,
      hasPrevPage: start > 0
    };
  },

  findById: id =>
    products.find(p => p.id === parseInt(id)),

  create: data => {
    const id = Math.max(...products.map(p => p.id)) + 1;
    const product = { id, ...data, createdAt: new Date().toISOString() };
    products.push(product);
    return product;
  },

  update: (id, data) => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;
    products[index] = { ...products[index], ...data };
    return products[index];
  },

  delete: id => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },

  getByUser: userId =>
    products.filter(p => p.createdBy === parseInt(userId))
};

module.exports = productModel;
