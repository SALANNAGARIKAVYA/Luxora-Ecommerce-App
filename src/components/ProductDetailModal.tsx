import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { getTranslation } from '../utils/translations';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Share2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle,
  Play,
  Rotate3d,
  ThumbsUp,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    reviews,
    addReview,
    likeReview,
    setIsCheckoutOpen,
    language,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'photos' | '360' | 'video'>('photos');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [threeSixtyFrameIndex, setThreeSixtyFrameIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    selectedProduct?.sizes ? selectedProduct.sizes[0] : undefined
  );
  const [selectedColor, setSelectedColor] = useState<any>(
    selectedProduct?.colors ? selectedProduct.colors[0] : undefined
  );
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  // Review Form
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const productReviews = reviews.filter(r => r.productId === selectedProduct.id);

  const handleCheckDelivery = () => {
    if (pincodeInput.trim().length < 5) {
      setPincodeStatus('Please enter a valid 5 or 6 digit pincode');
      return;
    }
    setPincodeStatus('Delivery available in 2-3 business days with Express Courier');
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedSize, selectedColor, 1);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;
    addReview({
      productId: selectedProduct.id,
      rating: newReviewRating,
      comment: newReviewText,
    });
    setNewReviewText('');
    setShowReviewForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-[#050505] text-white rounded-3xl border border-white/10 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Scroll Area */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-8 custom-scrollbar">
          {/* Top Product Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column: Media Gallery */}
            <div className="space-y-4">
              {/* Media Switcher Tabs */}
              <div className="flex items-center gap-2 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-2xl w-fit text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer ${
                    activeTab === 'photos' ? 'bg-amber-500 text-zinc-950 font-bold shadow-md' : 'text-zinc-500'
                  }`}
                >
                  Gallery
                </button>
                {selectedProduct.threeSixtyImages && (
                  <button
                    onClick={() => setActiveTab('360')}
                    className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === '360' ? 'bg-amber-500 text-zinc-950 font-bold shadow-md' : 'text-zinc-500'
                    }`}
                  >
                    <Rotate3d className="w-3.5 h-3.5" /> 360° Spin
                  </button>
                )}
                {selectedProduct.videoUrl && (
                  <button
                    onClick={() => setActiveTab('video')}
                    className={`px-4 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'video' ? 'bg-amber-500 text-zinc-950 font-bold shadow-md' : 'text-zinc-500'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" /> Video Preview
                  </button>
                )}
              </div>

              {/* Media Viewport */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group">
                {activeTab === 'photos' && (
                  <img
                    src={selectedProduct.images[selectedImageIndex] || selectedProduct.images[0]}
                    alt={selectedProduct.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                )}

                {activeTab === '360' && selectedProduct.threeSixtyImages && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
                    <img
                      src={selectedProduct.threeSixtyImages[threeSixtyFrameIndex]}
                      alt="360 view frame"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute bottom-4 inset-x-4 bg-zinc-950/80 backdrop-blur-md p-3 rounded-2xl text-center text-xs text-amber-400 font-mono">
                      Drag or Click to Spin 360° Frame ({threeSixtyFrameIndex + 1}/{selectedProduct.threeSixtyImages.length})
                      <div className="flex items-center justify-center gap-2 mt-2">
                        {selectedProduct.threeSixtyImages.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setThreeSixtyFrameIndex(idx)}
                            className={`w-3 h-3 rounded-full ${threeSixtyFrameIndex === idx ? 'bg-amber-400' : 'bg-zinc-600'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'video' && selectedProduct.videoUrl && (
                  <video
                    src={selectedProduct.videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Thumbnails */}
              {activeTab === 'photos' && selectedProduct.images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                        selectedImageIndex === idx ? 'border-amber-500 scale-105' : 'border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <img src={img} alt="thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Product Details & Purchase Actions */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-wider mb-1">
                  <span>{selectedProduct.brand}</span>
                  <span className="text-zinc-400 font-mono">SKU: {selectedProduct.sku}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                  {selectedProduct.title}
                </h1>

                {/* Star Rating & Review summary */}
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold border border-amber-500/20">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                    <span>{selectedProduct.rating}</span>
                  </div>
                  <span className="text-zinc-500">{selectedProduct.reviewCount} Verified Reviews</span>
                  <span className="text-emerald-500 font-medium">{selectedProduct.stock} In Stock</span>
                </div>
              </div>

              {/* Pricing Box */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold font-sans text-zinc-900 dark:text-white">
                    ${selectedProduct.price}
                  </span>
                  {selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-base text-zinc-400 line-through font-normal">
                      ${selectedProduct.originalPrice}
                    </span>
                  )}
                  {selectedProduct.discountPercent > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-amber-500 text-zinc-950 font-bold text-xs uppercase">
                      Save {selectedProduct.discountPercent}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500">Includes all applicable luxury import taxes and duties</p>
              </div>

              {/* Size Selection */}
              {selectedProduct.sizes && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Select Size: <span className="text-amber-500">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold'
                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {selectedProduct.colors && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Select Color: <span className="text-amber-500">{selectedColor?.name}</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {selectedProduct.colors.map(col => (
                      <button
                        key={col.name}
                        onClick={() => setSelectedColor(col)}
                        className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center ${
                          selectedColor?.name === col.name ? 'border-amber-500 scale-110 shadow-lg' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      >
                        {selectedColor?.name === col.name && (
                          <CheckCircle className="w-4 h-4 text-white drop-shadow-md" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Delivery Pincode Checker */}
              <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-zinc-800 dark:text-zinc-200">
                  <Truck className="w-4 h-4 text-amber-500" />
                  <span>Check Delivery Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={pincodeInput}
                    onChange={e => setPincodeInput(e.target.value)}
                    placeholder="Enter Zip/Pincode (e.g. 94107)"
                    className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={handleCheckDelivery}
                    className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs cursor-pointer hover:bg-amber-400"
                  >
                    Check
                  </button>
                </div>
                {pincodeStatus && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium animate-fade-in">
                    {pincodeStatus}
                  </p>
                )}
              </div>

              {/* Call-to-Action Buttons */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => addToCart(selectedProduct, selectedSize, selectedColor, 1)}
                    className="py-3.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer transform active:scale-98"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{getTranslation(language, 'addToCart')}</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="py-3.5 px-4 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs sm:text-sm shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer hover:bg-zinc-800 dark:hover:bg-zinc-100 transform active:scale-98"
                  >
                    <span>{getTranslation(language, 'buyNow')}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all cursor-pointer ${
                      isWishlisted
                        ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                        : 'text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-amber-500 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Item</span>
                  </button>
                </div>
              </div>

              {/* Guarantees & Policy Badges */}
              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{selectedProduct.warranty}</span>
                </div>
                <div className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
                  <RotateCcw className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{selectedProduct.returnPolicy}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Specifications & Description */}
          <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-lg font-serif font-bold text-zinc-900 dark:text-white">
              Product Overview & Specifications
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {selectedProduct.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {selectedProduct.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs"
                >
                  <span className="text-zinc-500 font-medium">{spec.label}</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews & Rating Breakdown */}
          <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold text-zinc-900 dark:text-white">
                  Customer Reviews ({productReviews.length})
                </h3>
                <p className="text-xs text-zinc-500">Verified buyer ratings & feedback</p>
              </div>

              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-bold hover:bg-amber-500 hover:text-zinc-950 transition-all cursor-pointer"
              >
                Write a Review
              </button>
            </div>

            {/* Write Review Form */}
            {showReviewForm && (
              <form onSubmit={handleSubmitReview} className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-amber-500/30 space-y-3 animate-fade-in">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Share Your Product Experience</h4>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-zinc-500">Rating:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className="cursor-pointer"
                      >
                        <Star className={`w-4 h-4 ${star <= newReviewRating ? 'text-amber-400 fill-current' : 'text-zinc-500'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={newReviewText}
                  onChange={e => setNewReviewText(e.target.value)}
                  placeholder="Describe product quality, fit, finish..."
                  className="w-full p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs outline-none focus:border-amber-500"
                  rows={3}
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-md cursor-pointer"
                >
                  Post Verified Review
                </button>
              </form>
            )}

            {/* Reviews List */}
            <div className="space-y-3">
              {productReviews.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No reviews submitted yet. Be the first to leave a review!</p>
              ) : (
                productReviews.map(rev => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {rev.userAvatar ? (
                          <img src={rev.userAvatar} alt={rev.userName} className="w-7 h-7 rounded-full object-cover" />
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-amber-500 text-zinc-950 font-bold flex items-center justify-center text-[10px]">
                            {rev.userName[0]}
                          </div>
                        )}
                        <div>
                          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{rev.userName}</span>
                          {rev.verifiedPurchase && (
                            <span className="ml-2 text-[10px] text-emerald-500 font-medium">Verified Buyer</span>
                          )}
                        </div>
                      </div>
                      <span className="text-zinc-400 text-[10px]">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <p className="text-zinc-600 dark:text-zinc-300">{rev.comment}</p>

                    <div className="flex items-center gap-4 text-[11px] text-zinc-500 pt-1">
                      <button
                        onClick={() => likeReview(rev.id)}
                        className="flex items-center gap-1 hover:text-amber-500 cursor-pointer"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Helpful ({rev.likes})</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
