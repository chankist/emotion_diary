import { useParams } from "react-router-dom";

const Diary = () => {

    const {id} = useParams();//useParams 선언
    console.log(id);

    return (
        <div>
            Diary 페이지 입니다.
            <h3>{id}번 일기</h3>
        </div>
    );
}

export default Diary;