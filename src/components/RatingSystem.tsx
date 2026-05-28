import { useState } from 'react';
import { Star, MessageCircle, ThumbsUp } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  helpful: number;
  verified: boolean;
}

interface RatingSystemProps {
  projectId: string;
  projectName: string;
  currentRating?: number;
  totalReviews?: number;
}

export const RatingSystem = ({
  currentRating = 4.5,
  totalReviews = 234,
}: RatingSystemProps) => {
  const [userRating, setUserRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewContent, setReviewContent] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  const reviews: Review[] = [
    {
      id: '1',
      author: 'أحمد علي',
      rating: 5,
      date: '2026-04-20',
      title: 'استثمار رائع جداً',
      content: 'فرصة استثمارية ممتازة مع عوائد عالية جداً وفريق احترافي',
      helpful: 45,
      verified: true,
    },
    {
      id: '2',
      author: 'فاطمة محمد',
      rating: 4,
      date: '2026-04-18',
      title: 'جيد لكن يحتاج تحسينات',
      content: 'المشروع جيد لكن يحتاج إلى المزيد من الشفافية في التقارير',
      helpful: 23,
      verified: true,
    },
    {
      id: '3',
      author: 'محمود حسن',
      rating: 5,
      date: '2026-04-15',
      title: 'تجربة رائعة من البداية',
      content: 'من أفضل الاستثمارات التي قمت بها، النتائج تتجاوز التوقعات',
      helpful: 67,
      verified: false,
    },
  ];

  const ratingDistribution = {
    5: 150,
    4: 60,
    3: 15,
    2: 5,
    1: 4,
  };

  const submitReview = () => {
    if (userRating && reviewTitle && reviewContent) {
      console.log({ userRating, reviewTitle, reviewContent });
      setUserRating(0);
      setReviewTitle('');
      setReviewContent('');
      setShowReviewForm(false);
    }
  };

  return (
    <Card className="bg-slate-800 border-slate-700 p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white">⭐ التقييمات والآراء</h2>

      {/* Overall Rating */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-5xl font-bold text-yellow-400 mb-2">{currentRating}</div>
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-5 h-5 ${
                  star <= Math.round(currentRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <p className="text-gray-400">{totalReviews} تقييم</p>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-2 mb-2">
              <span className="text-gray-400 text-sm w-8">{rating}⭐</span>
              <div className="flex-1 bg-slate-700 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{
                    width: `${(ratingDistribution[rating as keyof typeof ratingDistribution] / totalReviews) * 100}%`,
                  }}
                />
              </div>
              <span className="text-gray-400 text-sm w-12">
                {ratingDistribution[rating as keyof typeof ratingDistribution]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Button */}
      {!showReviewForm && (
        <Button
          onClick={() => setShowReviewForm(true)}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          اكتب تقييماً
        </Button>
      )}

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-slate-700 rounded-lg p-4 space-y-4">
          <div>
            <label className="block text-white text-sm font-semibold mb-2">التقييم</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setUserRating(star)}
                  className="transition"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= (hoveredRating || userRating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">عنوان التقييم</label>
            <input
              type="text"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              placeholder="عنوان التقييم..."
              className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">رأيك</label>
            <textarea
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              placeholder="شارك رأيك الصريح عن المشروع..."
              rows={4}
              className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <Button
              onClick={submitReview}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              نشر التقييم
            </Button>
            <Button
              onClick={() => setShowReviewForm(false)}
              className="flex-1 bg-slate-600 hover:bg-slate-500"
            >
              إلغاء
            </Button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">آخر التقييمات</h3>
        {reviews.map((review) => (
          <div key={review.id} className="bg-slate-700 rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-white">{review.author}</h4>
                  {review.verified && (
                    <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                      ✓ مشتري موثق
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(review.date).toLocaleDateString('ar-SA')}
                </p>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= review.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h5 className="font-semibold text-white mb-2">{review.title}</h5>
            <p className="text-gray-300 text-sm mb-3">{review.content}</p>

            <div className="flex gap-4">
              <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-green-500 transition">
                <ThumbsUp className="w-4 h-4" />
                مفيد ({review.helpful})
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-blue-500 transition">
                <MessageCircle className="w-4 h-4" />
                رد
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
