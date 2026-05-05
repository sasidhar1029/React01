import './myStyle.css'
function CssExample() {
    const divStyle = {
        color: 'black',
        backgroundColor: 'red',
        borderRadius: '34px',
        padding: '20px'
    };
    return (
        <div style={divStyle}>
            <p className='myDiv'>This is Paragraph</p>
        </div>
    );
}
export default CssExample;