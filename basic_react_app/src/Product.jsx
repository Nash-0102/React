function Product({ title, features, price }) {
    let isDiscount = price > 3000;
    let styles = { backgroundColor: isDiscount ? "yellow" : "" };
    const list = features.map((feature) => <li>{feature}</li>);
    return (
        <>
            <div className="Product" style={styles}>
                <h2>Product :{title}</h2>
                <h2>Features :{list}</h2>
                <h4>Price: {price}</h4>
                {price > 3000}
            </div>

        </>
    );
}

export default Product