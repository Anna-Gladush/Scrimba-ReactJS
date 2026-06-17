import { useState, useEffect } from "react"
// import WindowTracker from "./WindowTracker"

export default function Main() {
  const [meme, setMeme] = useState({
    src: "http://i.imgflip.com/1bij.jpg",
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
  })
  const [flipImg, setFlipImg] = useState(null)

  function handleInput(e) {
    const { value, name } = e.currentTarget
    setMeme(prevMeme => ({...prevMeme, [name]: value}))
  }

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then(res => res.json())
      .then(data => setFlipImg(data.data.memes))
  }, [])

  function getMEME() {
    const item = flipImg[Math.floor(Math.random() * flipImg.length)]
    setMeme(prevMeme => ({...prevMeme, src: item.url}))
  }

  return (
    <main>
      <div className="form">
        <label>Top Text
            <input
              type="text"
              placeholder="One does not simply"
              name="topText"
              onChange={handleInput}
            />
        </label>

        <label>Bottom Text
            <input
              type="text"
              placeholder="Walk into Mordor"
              name="bottomText"
              onChange={handleInput}
            />
        </label>
        <button onClick={getMEME}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.src}/>
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
)
}