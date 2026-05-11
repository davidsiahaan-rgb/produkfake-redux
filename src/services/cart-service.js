export const getCartByUserAPI = async(id) => {
    const promise = await fetch(`https://fakestoreapi.com/carts/user/${id}`);
    const response = await promise.json();
    return response;
}

export const getUserCartNameAPI = async(id) => {
    const promise = await fetch(`https://fakestoreapi.com/users/${id}`);
    const {username, name:{firstname, lastname}, email} = await promise.json();
    return {username, firstname, lastname, email};
}
