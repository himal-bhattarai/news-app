import { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner.js';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component'

export class News extends Component {
    static defaultProps = {
        country: "us",
        pageSize: 8,
        category: "general"
    }
    static propTypes = {
        country: PropTypes.string,
        pageSize: PropTypes.number,
        category: PropTypes.string
    }
    capatilizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    constructor(props) {
        super(props);
        this.state = {
            articles: [],
            loading: false,
            page: 1,
            totalResults: 0
        }
        document.title = `iNews - ${this.capatilizeFirstLetter(this.props.category)}`
    }
    async updateNews() {
        this.props.setProgress(10)
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        this.setState({ loading: true })
        let data = await fetch(url);
        this.props.setProgress(40)
        let paresdData = await data.json()
        this.props.setProgress(80)
        this.setState({ articles: paresdData.articles, totalResults: paresdData.totalResults, loading: false })
        this.props.setProgress(100)
    }
    async componentDidMount() {
        this.updateNews()
    }
fetchMoreData = async () => {
    const nextPage = this.state.page + 1;
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({
        page: nextPage,
        articles: [...(this.state.articles || []), ...(parsedData.articles || [])],
        totalResults: parsedData.totalResults || this.state.totalResults,
        loading: false
    });
};
    render() {
        return (
            <div className="container my-3">
                <h2>Top Headlines</h2>
                {this.state.loading && <Spinner />}
                <InfiniteScroll
                    dataLength={this.state.articles.length}
                    next={this.fetchMoreData}
                    hasMore={this.state.articles.length < this.state.totalResults}
                    loader={<Spinner />}
                >
                    <div className="container">
                        <div className="row">
                            {this.state.articles.map((e, index) => {
                                const uniqueKey = e.url ? e.url + index : index; // ✅ define key safely
                                return (
                                    <div key={uniqueKey} className="col-md-4">
                                        <NewsItem
                                            title={e.title ? e.title : ""}
                                            description={e.description ? e.description : ""}
                                            imgUrl={e.urlToImage}
                                            newsUrl={e.url}
                                            author={e.author}
                                            date={e.publishedAt}
                                            source={e.source?.name}
                                        />
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </InfiniteScroll>
            </div>
        )
    }
}

export default News