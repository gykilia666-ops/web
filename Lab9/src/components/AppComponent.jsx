import React from 'react';
import PostForm from './PostForm.jsx';
import PostList, { Post } from './PostList.jsx';
import { useStore } from '../store.jsx';

export default function AppComponent({ route }) {
  const { posts } = useStore();
  const feed = route === 'feed';
  const showList = () => { location.hash = 'posts'; };
  let content;
  if (feed) content = <><PostForm /><PostList posts={posts} /></>;
  else if (route === 'posts/new') content = <PostForm onSaved={showList} />;
  else if (route.startsWith('posts/')) {
    const post = posts.find(entry => entry.id === route.slice(6));
    content = post ? <Post post={post} onDeleted={showList} /> : <p>Публикация не найдена.</p>;
  } else content = <PostList posts={posts} linked />;
  return <>
    <a href="#">К заданиям</a>
    <h1>{feed ? 'Лента постов' : 'Журнал публикаций'}</h1>
    {!feed && <nav><a href="#posts">Все публикации</a><a href="#posts/new">Добавить</a></nav>}
    {content}
  </>;
}
