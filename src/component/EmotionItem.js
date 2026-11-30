import './EmotionItem.css';

function EmotionItem({id, img, name, onClick, isSelected}) {

    function handleOnClick() {
        onClick(id);
    }

    return (
        <div className={["EmotionItem", isSelected? `EmotionItem_on_${id}`:`EmotionItem_off`].join(" ")} onClick={handleOnClick}>
            <img alt={`emtion${id}`} src={img} />
            <span>{name}</span>

        </div>
    );
}

export default EmotionItem;