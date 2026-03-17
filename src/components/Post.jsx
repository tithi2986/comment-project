import React, { useState } from 'react'
import nature_log from "../images/nature-logo.jpg"
import nature_image from "../images/nature-image.jpg"

const Post = () => {

    const [showInput , setShowInput] = useState(false);
    const [comment , setComment] = useState('');
    const [comments , setComments] = useState([]);

    
  const handleSend = () => {
    if(comment.trim() === "")
       return

    setComments([...comments, comment])
    setComment("")
  }

  return (
    <>
      <div className="container">
          <div className="post">
            <div className="post-header">
                <div className="post-image">
                  <img src={nature_log} alt="" />
                </div>
               <div className="div">
                 <div>
                  <div className="user-name">tithi_2986</div>
                  <div className="user-location">Surat</div>
                </div>
                <div>
                    <i className="fa-solid fa-ellipsis"></i>
                </div>
               </div>
            </div>
            <div className="post-center">
              <img src={nature_image} alt="" height={300} />
            </div>
            <div className="post-icons">
              <div className="left">
                <div>
                  <i className="fa-regular fa-heart"></i>
                </div>
                <div onClick={() => setShowInput(!showInput)}>
                  <i className="fa-regular fa-comment"></i>
                </div>
                <div>
                  <i className="fa-regular fa-paper-plane"></i>
                </div>
              </div>
              <div className="right">
                <i className="fa-regular fa-bookmark"></i>
              </div>
            </div>

            <div className="caption">
              <p><strong>tithi_2986</strong> “Nature is the purest form of beauty.” 🌿</p>
            </div>
            
            {showInput && 
              <>
              <input type="text"
              className='input'
              placeholder='Enter your comment'
              value ={comment}
              onChange={(e) => setComment(e.target.value)}
              />
              <button onClick={handleSend} className='button'>Post</button>
              </>
            }

                <div className="comments">
                   {comments.map((c,i)=>(
                    <p key={i}><strong>user:</strong> {c}</p>
                    ))}
                </div>
          </div>
      </div>
    </>
  )
}

export default Post

