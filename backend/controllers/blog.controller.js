import { Blog } from "../models/blog.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/dataUri.js";
export const createBlog = async (req, res) => {
    try {
        const { title, category } = req.body;
        if (!title || !category) {
            return res.status(400).json({
                message: "Blog title and category are required",
            });
        }

        const blog = await Blog.create({
            title,
            category,
            author: req.id
        });

        return res.status(201).json({
            success: true,
            blog,
            message: "Blog Created Successfully."
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to create blog"
        });
    }
}

export const updateBlog = async (req, res) => {
    try {
        const blogId = req.params.blogId;
        const { title, description, category } = req.body;
        const file = req.file;

        let blog = await Blog.findById(blogId);
        if(!blog) {
            return res.status(404).json({
                message: "Blog not found"
            })
        }

        let thumbnail;
        if(file) {
          const fileUri = getDataUri(file);
          thumbnail = await cloudinary.uploader.upload(fileUri);  
        }

        const updateData = {title, description, category, author:req.id, thumbnail: thumbnail?.secure_url };

        blog = await Blog.findByIdAndUpdate(blogId, updateData, {new:true});

        res.status(200).json({ success: true, message: "Blog updated successfully", blog });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "error updating blog"
        })
    }
}

export const getOwnBlogs = async (req, res) => {
    try {
       const userId = req.id;
       if(!userId) {
         return res.status(400).json({
            message : "User ID is required"
         })
       } 
       const blogs = await Blog.find({author: userId}).populate({
         path: "author",
         select: "firstName lastName email photoUrl"
       })
       if(!blogs) {
         return res.status(404).json({
            message : "Blogs not found",
            blogs: [],
            success: false
         })
       }
       return res.status(200).json({
         blogs,
         success: true
       })

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error fetching blogs"
      })  
    }
}

export const deleteBlog = async (req, res) => {
    try {
      const blogId = req.params.id;
      const authorId = req.id
      const blog = await Blog.findById(blogId);
      if(!blog) {
        return res.status(404).json({
          success: false,
          message: "Blog not found"
        })
      }

      if(blog.author.toString() !== authorId) {
        return res.status(403).json({
          success: false,
          message: "unauthorized to delete this blog"
        })
      }
      //delete blog
      await Blog.findByIdAndDelete(blogId);
      return res.status(200).json({
        success: true,
        message: "Blog deleted successfully"
      })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error deleting blog",
            error: error.message 
        })
    }
}

export const getPublishedBlog = async (_, res) => {
  try {
    const blogs = await Blog.find({isPublished:true}).sort({createdAt: -1}).populate({
      path: "author",
      select: "firstName lastName  photoUrl"
    })
    if(!blogs) {
      return res.status(404).json({
        message: "No published blog found",
      })
    }
    return res.status(200).json({
      success: true,
      blogs
    })
  } catch (error) {
    return res.status(500).json({
      message: "failed to get published blog",
    })
  }
}

export const togglePublishBlog = async (req, res) => {
  try {
    const {blogId} = req.params;
    // const {publish} = req.query;

    const blog = await Blog.findById(blogId);
    if(!blog) {
      return res.status(404).json({
        message: "Blog not found"
      })
    }
    //publish status based on the query parameter
    blog.isPublished = !blog.isPublished;
    await blog.save();

    const statusMessage = blog.isPublished ? "published" : "unpublished";

    return res.status(200).json({
      success: true,
      message: `Blog is ${statusMessage}`
    })
  } catch (error) {
    return res.status(500).json({
      message: "failed to update status"
    })
  }
}

export const likeBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const likeKrneWaleUserKiId = req.id;
    const blog = await Blog.findById(blogId).populate({path: "likes"});

    if(!blog) {
      return res.status(404).json({
        message: "Blog not found",
        success: false
      })
    }
     //like logic
      await blog.updateOne({$addToSet: {likes: likeKrneWaleUserKiId}})
      await blog.save();
      return res.status(200).json({
        success: true,
        message: "Blog liked",
        blog
      })
  } catch (error) {
    console.log(error)
  }
}

export const dislikeBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const likeKrneWaleUserKiId = req.id;
    const blog = await Blog.findById(blogId);

    if(!blog) {
      return res.status(404).json({
        message: "Blog not found",
        success: false
      })
    }
    //dislike logic
      await blog.updateOne({$pull: {likes: likeKrneWaleUserKiId}})
      await blog.save();
      return res.status(200).json({
        success: true,
        message: "Blog disliked",
        blog
      })
  } catch (error) {
    console.log(error)
  }
}

export const getMyTotalBlogLikes = async (req, res) => {
   try {
    const userId = req.id;
    const myBlogs = await Blog.find({author: userId}).select("likes")
    const totalLikes = myBlogs.reduce((acc, blog)=> acc +(blog.likes?.length || 0), 0)
    
    return res.status(200).json({
      success: true,
      totalBlogs: myBlogs.length,
      totalLikes
    })
   } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get total blog likes"
    })
   }
}