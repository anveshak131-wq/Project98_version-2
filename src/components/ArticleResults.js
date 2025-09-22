import React from 'react';
import { ExternalLink, Calendar, User, Tag, Star } from 'lucide-react';

const ArticleResults = ({ articles }) => {
  if (articles.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Found {articles.length} Article{articles.length !== 1 ? 's' : ''}
      </h2>
      
      <div className="grid gap-6">
        {articles.map((article, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-semibold text-gray-800 flex-1 mr-4">
                {article.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="flex items-center text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="ml-1 text-sm font-medium">{article.relevance}</span>
                </span>
              </div>
            </div>

            <p className="text-gray-600 mb-4 leading-relaxed">
              {article.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-500">
              {article.authors && (
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  <span>{article.authors}</span>
                </div>
              )}
              
              {article.publicationDate && (
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{article.publicationDate}</span>
                </div>
              )}
              
              {article.journal && (
                <div className="flex items-center">
                  <Tag className="h-4 w-4 mr-1" />
                  <span>{article.journal}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {article.keywords && article.keywords.map((keyword, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                >
                  {keyword}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                Difficulty: <span className="font-medium capitalize">{article.difficulty}</span>
              </div>
              
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition duration-200"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Read Article
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleResults;

