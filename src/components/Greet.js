import { BsSearch } from 'react-icons/bs';
import { useState } from 'react';
function Greet(props){

    const productList = ["blue pant"
        , "black pant"
        , "blue shirt"
        , "black shoes"
        , "brown shoes"
        , "white pant"
        , "white shoes"
        , "red shirt"
        , "gray pant"
        , "white shirt"
        , "golden shoes"
        , "dark pant"
        , "pink shirt"
        , "yellow pant"];
    const [products, setProducts] = useState(productList);
    const [searchVal, setSearchVal] = useState("");
    function handleSearchClick() {
    if (searchVal === "") { setProducts(productList); return; }
    const filterBySearch = productList.filter((item) => {
        if (item.toLowerCase()
            .includes(searchVal.toLowerCase())) { return item; }
    })
    setProducts(filterBySearch);
    }
return(<div>
<h1>hello{props.name}</h1>

<div>
                <input onChange={e => setSearchVal(e.target.value)}>
                </input>
                <button className='btn btn-success' onClick={handleSearchClick} >search</button>
            </div>
            <div>

                {products.map((product) => {
                    return (
                        <div>{product}</div>
                    )
                })
                }

            </div>

</div>);
}

export default Greet;