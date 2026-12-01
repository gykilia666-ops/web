import React from 'react';
const h = React.createElement;
const {useState} = React;
function PostForm({save}) {
  const [title,setTitle]=useState('');
  const [text,setText]=useState('');
  return h('form',{onSubmit:e=>{
    e.preventDefault(); if(title.trim() && text.trim()) {save(title.trim(),text.trim()); setTitle(''); setText('');}
  }},h('label',null,'Название',h('input',{required:true,value:title,onChange:e=>setTitle(e.target.value)})),
    h('label',null,'Текст',h('textarea',{required:true,value:text,onChange:e=>setText(e.target.value)})),
    h('button',{type:'submit'},'Опубликовать'));
}
function PostList({posts,remove,linked=true}) {
  if(!posts.length) return h('p',null,'Публикаций пока нет.');
  return posts.map(p=>h('article',{key:p.id},h('h2',null,linked ? h('a',{href:'posts.html?id='+encodeURIComponent(p.id)},p.title) : p.title),
    h('p',null,p.text),h('time',{dateTime:p.date},new Date(p.date).toLocaleDateString('ru-RU')),
    h('button',{onClick:()=>remove(p.id)},'Удалить')));
}
export default function AppComponent({feed}){
  const [posts,setPosts]=useState(()=>{try{return JSON.parse(localStorage.getItem('webSFU-posts'))||[]}catch{return []}});
  const params = new URLSearchParams(location.search);

  function updatePosts(next) {
    setPosts(next);
    try { localStorage.setItem('webSFU-posts', JSON.stringify(next)); } catch {}
    if (!feed && location.search) {
      location.assign('posts.html');

    }
  }

  function save(title, text) {
    const post = { id: crypto.randomUUID(), title, text, date: new Date().toISOString() };
    updatePosts([post, ...posts]);
  }

  function remove(id) {
    updatePosts(posts.filter(post => post.id !== id));
  }
  if (feed) {
    return h(React.Fragment, null, h('a',{href:'index.html'},'К заданиям'),
      h('h1',null,'Лента постов'), h(PostForm,{save}), h(PostList,{posts,remove,linked:false}));
  }
  let view;
  if(params.get('page') === 'new') view=h(PostForm,{save});
  else if(params.has('id')){
    const post=posts.find(p=>p.id===params.get('id'));
    view=post?h('article',null,h('h2',null,post.title),h('p',null,post.text),h('time',{dateTime:post.date},new Date(post.date).toLocaleString('ru-RU')),h('button',{onClick:()=>remove(post.id)},'Удалить')):h('p',null,'Публикация не найдена.');
  } else view=h(PostList,{posts,remove});
  return h(React.Fragment,null,h('a',{href:'index.html'},'К заданиям'),h('h1',null,'Публикации'),h('nav',null,h('a',{href:'posts.html'},'Все публикации'),h('a',{href:'posts.html?page=new'},'Добавить')),view);
}
