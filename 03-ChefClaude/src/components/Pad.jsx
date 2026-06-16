export default function Pad({color, on, handleClick, id}) {

    return (
        <button 
          style={{backgroundColor: color}} 
          className={on ? "on" : null}
          onClick={() => handleClick(id)}
        ></button>
    )
}