// news.js
import { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner.js';
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component'

const News = (props) => {
  const [articles, setArticles] = useState([])
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  const capatilizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const updateNews = async () => {
    props.setProgress(10)
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=1&pageSize=${props.pageSize}`;
    setPage(1)
    try {
      let data = await fetch(url);
      props.setProgress(40)
      let parsedData = await data.json()
      props.setProgress(70)
      setArticles(parsedData.articles)
      setTotalResults(parsedData.totalResults)
      
      const totalPages = Math.ceil(parsedData.totalResults / props.pageSize)
      setHasMore(totalPages > 1)
      
    } catch (error) {
      console.error("Error fetching news:", error)
      setHasMore(false)
    }
    props.setProgress(100)
  }

  useEffect(() => {
    document.title = `iNews - ${capatilizeFirstLetter(props.category)}`
    updateNews()
    // eslint-disable-next-line
  }, [])

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    const totalPages = Math.ceil(totalResults / props.pageSize)
    if (nextPage > totalPages) {
      setHasMore(false)
      return
    }

    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${props.pageSize}`;
    
    try {
      let data = await fetch(url);
      let parsedData = await data.json()
      
      if (parsedData.articles && parsedData.articles.length > 0) {
        setArticles(prevArticles => [...prevArticles, ...parsedData.articles])
        setPage(nextPage)
        
        if (nextPage >= Math.ceil(totalResults / props.pageSize)) {
          setHasMore(false)
        }
      } else {
        setHasMore(false)
      }
    } catch (error) {
      console.error("Error fetching more news:", error)
      setHasMore(false)
    }
  };

  return (
    <div className="container my-3">
      <h2 style={{ marginTop: '80px' }}>Top Headlines</h2>
      
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.map((e, index) => {
              return (
                <div key={e.url + index} className="col-md-4">
                  <NewsItem
                    title={e.title ? e.title : ""}
                    description={e.description ? e.description : ""}
                    imgUrl={e.urlToImage}
                    newsUrl={e.url}
                    author={e.author}
                    date={e.publishedAt}
                    source={e.source.name}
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

News.defaultProps = {
  country: "us",
  pageSize: 8,
  category: "general"
}

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string
}

export default News