// // // // const products = [
// // // //     { id: 1, title: "iPhone 15", price: 1200, stock: 5 },
// // // //     { id: 2, title: "Samsung S24", price: 1000, stock: 8 },
// // // // ];

// // // // function addProduct(title, price, stock) {
// // // //     let newProduct = {
// // // //         id: products.length + 1,
// // // //         title: title,
// // // //         price: price,
// // // //         stock: stock
// // // //     };

// // // //     products.push(newProduct);

// // // //     return newProduct;
// // // // }

// // // // function printProducts() {
// // // //     for (let i = 0; i < products.length; i++) {
// // // //         console.log(
// // // //             products[i].id + " - " +
// // // //             products[i].title + " - $" +
// // // //             products[i].price + " - stock: " +
// // // //             products[i].stock
// // // //         );
// // // //     }
// // // // }

// // // // function updateProduct(id, dataObj) {
// // // //     for (let i = 0; i < products.length; i++) {

// // // //         if (products[i].id === id) {

// // // //             if (dataObj.title !== undefined) {
// // // //                 products[i].title = dataObj.title;
// // // //             }

// // // //             if (dataObj.price !== undefined) {
// // // //                 products[i].price = dataObj.price;
// // // //             }

// // // //             if (dataObj.stock !== undefined) {
// // // //                 products[i].stock = dataObj.stock;
// // // //             }

// // // //             return products[i];
// // // //         }
// // // //     }

// // // //     return "Product not found";
// // // // }

// // // // function deleteProduct(id) {
// // // //     for (let i = 0; i < products.length; i++) {

// // // //         if (products[i].id === id) {

// // // //             let deleted = products[i];

// // // //             products.splice(i, 1);

// // // //             return deleted;
// // // //         }
// // // //     }

// // // //     return "Product not found";
// // // // }



// // // // console.log(addProduct("Redmi Note 13", 300, 10));

// // // // printProducts();

// // // // console.log(updateProduct(1, { price: 1500 }));

// // // // console.log(deleteProduct(2));

// // // // printProducts();


// // // // ============================================================================================================================================


// // // // 2           


// // // const users = [
// // //     { id: 1, fullName: "Ali Valiyev", age: 23, isActive: true },
// // //     { id: 2, fullName: "John Doe", age: 30, isActive: false },
// // // ];


// // // function addUser(fullName, age) {

// // //     const newUser = {
// // //         id: users.length + 1,
// // //         fullName: fullName,
// // //         age: age,
// // //         isActive: true
// // //     };

// // //     users.push(newUser);

// // //     return newUser;
// // // }

// // function printUsers() {

// // //     for (let i = 0; i < users.length; i++) {

// // //         let status =
// // //             users[i].isActive ? "Active" : "Inactive";

// // //         console.log(
// // //             users[i].id + " - " +
// // //             users[i].fullName + " - " +
// // //             users[i].age + " yosh - " +
// // //             status
// // //         );
// // //     }
// // // }


// // // function toggleUserStatus(id) {

// // //     for (let i = 0; i < users.length; i++) {

// // //         if (users[i].id === id) {

// // //             users[i].isActive =
// // //                 !users[i].isActive;

// // //             return users[i];
// // //         }
// // //     }

// // //     return "User not found";
// // // }

// // // function deleteUser(id) {

// // //     for (let i = 0; i < users.length; i++) {

// // //         if (users[i].id === id) {

// // //             let deletedUser = users[i];

// // //             users.splice(i, 1);

// // //             return deletedUser;
// // //         }
// // //     }

// // //     return "User not found";
// // // }




// // // console.log(addUser("Sardor Karimov", 20));

// // // printUsers();

// // // console.log(toggleUserStatus(1));

// // // console.log(deleteUser(2));

// // // printUsers();



// // // =============================================================================================================================


// // // 3         

// // const todos = [
// //     { id: 1, title: "Learn JS", completed: false, priority: "high" },
// //     { id: 2, title: "Build UI", completed: true, priority: "medium" },
// // ];


// // function addTodo(title, priority) {

// //     const newTodo = {
// //         id: todos.length + 1,
// //         title: title,
// //         completed: false,
// //         priority: priority
// //     };

// //     todos.push(newTodo);

// //     return newTodo;
// // }

// // function printTodos() {

// //     for (let i = 0; i < todos.length; i++) {

// //         let status =
// //             todos[i].completed ? "[x]" : "[ ]";

// //         console.log(
// //             todos[i].id + " - " +
// //             todos[i].title + " - " +
// //             status + " - priority: " +
// //             todos[i].priority
// //         );
// //     }
// // }


// // function markTodo(id, completed) {

// //     for (let i = 0; i < todos.length; i++) {

// //         if (todos[i].id === id) {

// //             todos[i].completed = completed;

// //             return todos[i];
// //         }
// //     }

// //     return "Todo not found";
// // }

// // function deleteTodo(id) {

// //     for (let i = 0; i < todos.length; i++) {

// //         if (todos[i].id === id) {

// //             let deletedTodo = todos[i];

// //             todos.splice(i, 1);

// //             return deletedTodo;
// //         }
// //     }

// //     return "Todo not found";
// // }



// // console.log(addTodo("Practice React", "high"));

// // printTodos();

// // console.log(markTodo(1, true));

// // console.log(deleteTodo(2));

// // printTodos();


// //  ====================================================================================================================


// // 4     


// const posts = [
//     { id: 1, title: "React Tips", content: "....", views: 10, isPublished: true },
//     { id: 2, title: "JS Arrays", content: "....", views: 0, isPublished: false },
// ];


// function addPost(title, content) {

//     const newPost = {
//         id: posts.length + 1,
//         title: title,
//         content: content,
//         views: 0,
//         isPublished: false
//     };

//     posts.push(newPost);

//     return newPost;
// }

// function printPosts() {

//     for (let i = 0; i < posts.length; i++) {

//         let status =
//             posts[i].isPublished ? "Published" : "Draft";

//         console.log(
//             posts[i].id + " - " +
//             posts[i].title + " - views: " +
//             posts[i].views + " - " +
//             status
//         );
//     }
// }


// function updatePost(id, dataObj) {

//     for (let i = 0; i < posts.length; i++) {

//         if (posts[i].id === id) {

//             if (dataObj.title !== undefined) {
//                 posts[i].title = dataObj.title;
//             }

//             if (dataObj.content !== undefined) {
//                 posts[i].content = dataObj.content;
//             }

//             if (dataObj.views !== undefined) {
//                 posts[i].views = dataObj.views;
//             }

//             if (dataObj.isPublished !== undefined) {
//                 posts[i].isPublished = dataObj.isPublished;
//             }

//             return posts[i];
//         }
//     }

//     return "Post not found";
// }


// function deletePost(id) {

//     for (let i = 0; i < posts.length; i++) {

//         if (posts[i].id === id) {

//             let deletedPost = posts[i];

//             posts.splice(i, 1);

//             return deletedPost;
//         }
//     }

//     return "Post not found";
// }




// console.log(addPost("Node JS", "Backend course"));

// printPosts();

// console.log(updatePost(1, { views: 20 }));

// console.log(deletePost(2));

// printPosts();



// ====================================================================================================================


//  5    

const orders = [
    { id: 1, customer: "Nazira", total: 250, status: "new" },
    { id: 2, customer: "Asadbek", total: 120, status: "paid" },
];

function addOrder(customer, total) {

    const newOrder = {
        id: orders.length
            ? orders.at(-1).id + 1
            : 1,

        customer: customer,
        total: total,
        status: "new"
    };

    orders.push(newOrder);

    return newOrder;
}


function printOrders() {

    orders.forEach(order => {

        console.log(
            order.id + " - " +
            order.customer + " - $" +
            order.total + " - status: " +
            order.status
        );
    });
}


function updateOrderStatus(id, status) {

    const validStatus = [
        "new",
        "paid",
        "shipped",
        "canceled"
    ];

    if (!validStatus.includes(status)) {
        return "Invalid status";
    }

    const order = orders.find(order => order.id === id);

    if (!order) {
        return "Order not found";
    }

    order.status = status;

    return order;
}


function deleteOrder(id) {

    const index =
        orders.findIndex(order => order.id === id);

    if (index === -1) {
        return "Order not found";
    }

    const deletedOrder = orders[index];

    orders.splice(index, 1);

    return deletedOrder;
}

console.log(addOrder("Sardor", 500));

printOrders();

console.log(updateOrderStatus(1, "shipped"));

console.log(deleteOrder(2));

printOrders();