import products from "../data/products.js";

function getAllProducts(req,res) {
  const minimumPrice = req.query.minPrice;
  const maximumPrice = req.query.maxPrice;
  const sortQuery = req.query.sort;
  const limitQuery = req.query.limit;
  const pageQuery = req.query.page;
  const searchQuery = req.query.search;
  const fieldsQuery = req.query.fields;
  const categoryQuery = req.query.category;

  const hasMin = minimumPrice !== undefined;
  const hasMax = maximumPrice !== undefined;
  const hasSort = sortQuery !== undefined;
  const hasLimit = limitQuery !== undefined;
  const hasPage = pageQuery !== undefined;
  const hasFields = fieldsQuery !== undefined;
  const hasCategory = categoryQuery !== undefined;

  const minimumValue = Number(minimumPrice);
  const maximumValue = Number(maximumPrice);
  
  let limit = limitQuery === undefined ? 10 : Number(limitQuery);
  let page = pageQuery === undefined ? 1 : Number(pageQuery);

  if((hasMin && minimumPrice.trim() === "") || (hasMax && maximumPrice.trim() === "") || (hasSort && sortQuery.trim() === "") || (hasFields && fieldsQuery.trim() === "") || (hasCategory && categoryQuery.trim() === "")) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  if((hasMin && minimumValue < 0) || (hasMax && maximumValue < 0) || (hasLimit && limit < 0) || (hasPage && page < 0)) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  if((hasMin && !Number.isFinite(minimumValue)) || (hasMax && !Number.isFinite(maximumValue)) || (hasLimit && !Number.isFinite(limit)) || (hasPage && !Number.isFinite(page))) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  if(hasMin && hasMax && minimumValue > maximumValue) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  let result = products;

  if(hasSort && sortQuery !== "price" && sortQuery !== "-price") {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  if(limit <= 0 || page <=0 || !Number.isInteger(limit) || !Number.isInteger(page)) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  if(hasMin) {
    result = result.filter((product)=>{
      return product.price >= minimumValue
    });
  }
  
  if(hasMax) {
    result = result.filter((product)=>{
      return product.price <= maximumValue
    });
  }

  if(hasCategory) {
    const categoryArray = categoryQuery.split(",").map((category)=>{
      return category.trim();
    });

    const emptyCategory = categoryArray.find((category)=> category === "");
    if(emptyCategory !== undefined) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }

    result = result.filter((product)=>{
      return product.category.some((category)=>{
        return categoryArray.includes(category);
      });
    });
  }

  const normalizedSearch = searchQuery?.trim().toLowerCase();
  if(normalizedSearch) {
    result = result.filter((product)=>{
      return product.name.toLowerCase().includes(normalizedSearch)
    });
  }

  if(hasSort) {
    if(sortQuery === "-price") {
      result = result.toSorted((a,b)=>{
        return b.price - a.price;
      });
    }
    else if(sortQuery === "price") {
      result = result.toSorted((a,b)=>{
        return a.price - b.price;
      });
    }
  }

  const totalProducts = result.length;
  const totalPages = Math.ceil(totalProducts/limit);
  const offset = (page - 1) * limit;
  let requiredProducts = result.slice(offset, offset + limit);

  const allowlist = ["id","name","price","category"];
  if(hasFields) {
    const fields = fieldsQuery.split(",").map((field)=>{
      return field.trim();
    });
  
    const emptyField = fields.find((field)=> field === "");
    if(emptyField !== undefined) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }
    const invalidFields = fields.filter((field)=>{
      return !allowlist.includes(field);
    });
  
    if(invalidFields.length > 0) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }

    if(new Set(fields).size !== fields.length) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request",
      });
    }
  
    requiredProducts = requiredProducts.map((product)=>{
      const requestedFieldsAllowed = fields.map((field)=>{
        return [field, product[field]]
      })
      return Object.fromEntries(requestedFieldsAllowed);
    })  
  }

  res.status(200).json({
    data: requiredProducts,
    pagination: {
      totalProducts,
      currentPage: page,
      totalPages,
      limit
    }
  });
}

function getProductById(req,res) {
  const id = req.params.id;

  const productFound = products.find((product)=>{
    return product.id === id;
  });

  if(!productFound) {
    return res.status(404).json({
      status: "error",
      message: "404 Not Found"
    });
  }
  
  res.status(200).json({
    status: "success",
    data: productFound
  });
}

function createProduct(req,res) {
  const body = req.body;

  if(body === undefined || body === null || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  const name = body.name;
  const price = body.price;
  const category = body.category;

  if((name === undefined) || (price === undefined) || (category === undefined)) { 
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }
  if((typeof name !== "string") || (name.trim() === "")) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }
  if(typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }
  

  if(typeof category !== "string" || category.trim() === "") {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  const categories = category.split(",").map((category)=>{
    return category.trim();
  });

  if(categories.some((category)=> category.trim() === "")) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    });
  }

  const newProduct = {
    id: crypto.randomUUID(),
    name: name,
    price: price,
    category: categories
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
}

function updateProduct(req,res) {
  const id = req.params.id;
  const body = req.body;

  if(body === undefined || body === null || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    })
  }

  const name= body.name;
  const price= body.price;
  const category = body.category;

  const productFound = products.find((product)=>{
    return product.id === id;
  });

  if(name === undefined && price === undefined && category === undefined) {
    return res.status(400).json({
      status: "error",
      message: "400 Bad Request"
    })
  }

  if(!productFound) {
    return res.status(404).json({
      status: "error",
      message: "404 Not Found"
    });
  }

  if(name !== undefined) {
    if(typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }
  }
  if(price !== undefined) {
    if(typeof price !== "number" || !Number.isFinite(price) || price < 0) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }
  }

  if(category !== undefined) {
    if(typeof category !== "string" || category.trim() === "") {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      });
    }

    const categories = category.split(",").map((category)=>{
      return category.trim();
    });
  
    if(categories.some((category)=> category.trim() === "")) {
      return res.status(400).json({
        status: "error",
        message: "400 Bad Request"
      })
    }

    productFound.category = categories;
  }


  if(name !== undefined) {
    productFound.name = name;
  }

  if(price !== undefined) {
    productFound.price = price;
  }

  res.status(200).json(productFound);
}

function deleteProduct(req,res) {
  const id = req.params.id;

  const productFound = products.find((product)=>{
    return product.id === id;
  });

  if(!productFound) {
    return res.status(404).json({
      status: "error",
      message: "404 Not Found"
    })
  }
  
  const index = products.indexOf(productFound);
  products.splice(index, 1);

  res.status(200).json({
    status: "success",
    message: `Product ${id} deleted`,
    data: productFound
  });
}

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct }; 