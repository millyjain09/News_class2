import React, { Component } from 'react'

export class NewsItem extends Component {
  render() {
    let {title,description,imageurl,newsUrl,author,date,source}=this.props;
    return (
      <div >
       
      <div className="card" style={{width: "18rem"}}>
         <div style={{display:'flex',
          justifyContent:'flex-end',
            position:'absolute',
            right:'0',
            zIndex:'1'
          
        }}>
             <span className="badge rounded-pill bg-danger" >
   {source}
    
  </span>
        </div>
       
  <img src={imageurl?imageurl:"https://ichef.bbci.co.uk/news/1024/branded_news/f497/live/d115dd40-4767-11f0-84b6-6bf0f66205f1.jpg"} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title}...</h5>
    <p className="card-text">{description}...</p>
    <p className='card-text'><small className='text-muted'>By {!author?"Unknown":author} on {new Date(date).toGMTString()}</small></p>
    <a href={newsUrl} taget="_blank" className="btn btn-sm btn-dark">Read More</a>
  </div>
</div>
      </div>
    )
  }
}

export default NewsItem
