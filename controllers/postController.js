const posts =
require("../data/posts");


// GET ALL POSTS WITH PAGINATION

const getPosts = (req,res) => {

  let page =
    parseInt(req.query.page) || 1;

  let limit =
    parseInt(req.query.limit) || 5;

  if(page < 1 || limit < 1){

    return res.status(400).json({
      message:
      "Invalid page or limit"
    });

  }

  const startIndex =
    (page - 1) * limit;

  const endIndex =
    startIndex + limit;

  const paginatedPosts =
    posts.slice(
      startIndex,
      endIndex
    );

  if(
    paginatedPosts.length === 0
  ){

    return res.status(404).json({
      message:
      "No posts found"
    });

  }

  res.json({

    totalPosts:
      posts.length,

    totalPages:
      Math.ceil(
        posts.length / limit
      ),

    currentPage:
      page,

    posts:
      paginatedPosts

  });

};


// GET SINGLE POST

const getPostById =
(req,res) => {

  const post =
    posts.find(
      post =>
      post.id ===
      parseInt(req.params.id)
    );

  if(!post){

    return res.status(404).json({
      message:
      "Post not found"
    });

  }

  res.json(post);

};


// CREATE POST

const createPost =
(req,res) => {

  const {
    title,
    content,
    author
  } = req.body;

  if(
    !title ||
    title.length < 5
  ){

    return res.status(400).json({
      message:
      "Title must contain minimum 5 characters"
    });

  }

  if(
    !content ||
    content.length < 20
  ){

    return res.status(400).json({
      message:
      "Content must contain minimum 20 characters"
    });

  }

  const newPost = {

    id:
      posts.length + 1,

    title,

    content,

    author,

    createdAt:
      new Date(),

    updatedAt:
      new Date()

  };

  posts.push(newPost);

  res.status(201).json({

    message:
      "Post created successfully",

    post:
      newPost

  });

};


// UPDATE POST

const updatePost =
(req,res) => {

  const post =
    posts.find(
      post =>
      post.id ===
      parseInt(req.params.id)
    );

  if(!post){

    return res.status(404).json({
      message:
      "Post not found"
    });

  }

  const {
    title,
    content,
    author
  } = req.body;

  if(
    title &&
    title.length < 5
  ){

    return res.status(400).json({
      message:
      "Title must contain minimum 5 characters"
    });

  }

  if(
    content &&
    content.length < 20
  ){

    return res.status(400).json({
      message:
      "Content must contain minimum 20 characters"
    });

  }

  post.title =
    title || post.title;

  post.content =
    content || post.content;

  post.author =
    author || post.author;

  post.updatedAt =
    new Date();

  res.json({

    message:
      "Post updated successfully",

    post

  });

};


// DELETE POST

const deletePost =
(req,res) => {

  const index =
    posts.findIndex(
      post =>
      post.id ===
      parseInt(req.params.id)
    );

  if(index === -1){

    return res.status(404).json({
      message:
      "Post not found"
    });

  }

  posts.splice(index,1);

  res.json({
    message:
    "Post deleted successfully"
  });

};


module.exports = {

  getPosts,

  getPostById,

  createPost,

  updatePost,

  deletePost

};