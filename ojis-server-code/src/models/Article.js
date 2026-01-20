
import mongoose from 'mongoose';

const { Schema } = mongoose;

 const ArticleSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
  },
   tags: {
    type: [String], 
    required: [true, 'Blog tags is required'],
    trim: true,
    default: [],
  },
  publishedDate: {
    type: Date,
    required: [true, 'Published date is required'],
    default: Date.now,
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
  },
  bannerImage: {
    type: String,
    required: false,
  },
  content: {
    type: String,
    required: [true, 'Blog content is required'],
    trim: true,
  },
  slug: {
    type: String,
    lowercase: true,
    unique: true,
    required: true,
    default: function () {
      return (
        this.title
          .toLowerCase()
          .replace(/[^\w\s]/gi, '')
          .replace(/\s+/g, '-')
          // + '-' +
          // new Date().getTime().toString().slice(-4)
      );
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
  views: {
    type: Number,
    default: 0,
  },
});

ArticleSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

ArticleSchema.index({ slug: 1 });

export default mongoose.model('Article', ArticleSchema);
