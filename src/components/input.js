function Input({ type, value, readOnly }) {

    if (readOnly !== undefined){
        return <input type={type} value={value} readOnly />
    }else{
        return <input type={type} value={value} />
    }
}
export default Input;
