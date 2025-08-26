interface Props{
    title: string;
    itemList: string;
}

export const PreviousSearches = ({title, itemList}:Props) => {
    return (
        <div className="previous-searches">
            <h2>{title}</h2>
            <ul className="previous-searches-list">
                <li>{itemList}</li>
            </ul>
        </div>
    )
}
