

function List(props) {

    const category = props.category;
    const itemList = props.items;

    const listitems = itemList.map(item => <li key={item.id}>
        {item.name}:&nbsp;{item.calorie}
    </li>
    )

    return (
        <>
            <h3 className="list-category">{category}</h3>
            <ol
            className="list-items">{listitems}</ol>
        </>
    )
}

export default List