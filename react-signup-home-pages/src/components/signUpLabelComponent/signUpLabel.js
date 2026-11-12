function Sign_Up_Label (objectData) {
    console.log(objectData)

    let {labelText} = objectData;
    console.log(labelText)
return (
<label>{labelText}</label>
);
}

export default Sign_Up_Label;