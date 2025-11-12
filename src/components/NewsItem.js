import { Component } from 'react'

export class NewsItem extends Component {

    render() {
        let { title, description, imgUrl, newsUrl, author, date, source } = this.props;
        return (
            <div className="card my-3">
                <div style={{display: "flex", justifyContent: "flex-end", position: "absolute", right:0}}>
                <span className="badge text-bg-danger">{source}</span>
                </div>
                <img src={!imgUrl ? "https://placehold.co/600x400" : imgUrl} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title" style={{ textAlign: "justify" }} >{title.length >= 55 ? title.slice(0, 55) : title}...</h5>
                    <p className="card-text" style={{ textAlign: "justify" }}>{description.length >= 80 ? description.slice(0, 80) : description}...</p>
                    <p className='card-text'><small className="text-muted">By <strong>{!author ? "Unkmown" : author}</strong> on {new Date(date).toGMTString()}</small></p>
                    <a href={newsUrl} rel="noreferrer" target='_blank' className="btn btm-sm btn-dark">Read More</a>
                </div>
            </div>
        )
    }
}

export default NewsItem