import { Component } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner.js';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 8,
    category: 'general',
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
    apiKey: PropTypes.string.isRequired,
    setProgress: PropTypes.func,
  };

  capatilizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],       // ✅ always an array
      loading: false,
      page: 1,
      totalResults: 0,
    };
    document.title = `iNews - ${this.capatilizeFirstLetter(this.props.category)}`;
  }

  async updateNews() {
    try {
      this.props.setProgress?.(10);
      const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
      this.setState({ loading: true });

      let data = await fetch(url);
      let parsedData = await data.json();

      this.props.setProgress?.(70);
      this.setState({
        articles: parsedData.articles || [],           // ✅ fallback to []
        totalResults: parsedData.totalResults || 0,
        loading: false,
      });
      this.props.setProgress?.(100);
    } catch (error) {
      console.error('Error fetching news:', error);
      this.setState({ loading: false });
    }
  }

  async componentDidMount() {
    await this.updateNews();
  }

  fetchMoreData = async () => {
    const nextPage = this.state.page + 1;
    try {
      const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
      let data = await fetch(url);
      let parsedData = await data.json();

      this.setState({
        page: nextPage,
        articles: [...(this.state.articles || []), ...(parsedData.articles || [])],
        totalResults: parsedData.totalResults || this.state.totalResults,
        loading: false,
      });
    } catch (error) {
      console.error('Error fetching more data:', error);
    }
  };

  render() {
    // ✅ Safeguard: ensure articles is always an array
    const articles = Array.isArray(this.state.articles) ? this.state.articles : [];

    return (
      <div className="container my-3">
        <h2 className="text-center">Top Headlines</h2>

        {this.state.loading && <Spinner />}

        <InfiniteScroll
          dataLength={articles.length || 0}          // ✅ safe
          next={this.fetchMoreData}
          hasMore={articles.length < this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {articles.map((e, index) => {
                const uniqueKey = e.url ? e.url + index : index;
                return (
                  <div key={uniqueKey} className="col-md-4">
                    <NewsItem
                      title={e.title || ''}
                      description={e.description || ''}
                      imgUrl={e.urlToImage}
                      newsUrl={e.url}
                      author={e.author || 'Unknown'}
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
    );
  }
}

export default News;
