function Button(props){
    const bgColor = ('bg' in props) ? props.bg : 'black';
    return (
        <button
            type="button"
            style={{
                backgroundColor: bgColor,
                color: "white",
            }}
        >
            버튼임ㅎ
        </button>
    );
}
export default Button;
