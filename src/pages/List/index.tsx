import React, { FC, useState } from 'react'
import styles from './index.module.scss'
import QuestionCard from '../../components/QuestionCard'
import { produce } from 'immer'

// 问卷列表
const questionListRaw = [
  {
    _id: 'q1',
    title: '问卷1',
    isPublished: false,
    isStar: false,
    answerCount: 5,
    createdAt: '2025-11-26 10:20',
  },
  {
    _id: 'q2',
    title: '问卷2',
    isPublished: true,
    isStar: false,
    answerCount: 2,
    createdAt: '2025-11-27 10:20',
  },
  {
    _id: 'q3',
    title: '问卷3',
    isPublished: false,
    isStar: false,
    answerCount: 3,
    createdAt: '2025-11-28 10:20',
  },
  {
    _id: 'q4',
    title: '问卷4',
    isPublished: true,
    isStar: true,
    answerCount: 5,
    createdAt: '2025-11-29 10:20',
  },
]

const List: FC = () => {
  const [questionList, setQuestionList] = useState(questionListRaw)
  // 增加
  // const add = () => {
  //   const r = Math.random().toString().slice(-3)
  //   setQuestionList(
  //     produce(draft => {
  //       draft.push({
  //         _id: `q${r}`,
  //         title: `问卷${r}`,
  //         isPublished: false,
  //       })
  //     })
  //   )
  // }

  //   // 发布问卷 第一种写法
  //   const publishQuestion = (id: string) => {
  //     setQuestionList(prev =>
  //       prev.map(p => {
  //         if (p.id === id) return { ...p, isPublished: true }
  //         else return p
  //       })
  //     )
  //   }
  // 发布问卷 immer写法
  const publishQuestion = (id: string) => {
    setQuestionList(
      produce(draft => {
        let item = draft.find(d => d._id === id)
        item && (item.isPublished = true)
      })
    )
  }
  // 删除问卷 第一种写法
  //   const del = (id: string) => {
  //     setQuestionList(prev => prev.filter(p => p.id !== id))
  //   }

  // 删除问卷 immer写法
  const del = (id: string) => {
    setQuestionList(
      produce(draft => {
        const index = draft.findIndex(d => d._id === id)
        draft.splice(index, 1)
      })
    )
  }
  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <h3>我的问卷</h3>
        </div>
        <div className={styles.right}>搜索框</div>
      </div>
      <div className={styles.content}>
        {questionList.map(q => {
          const { _id } = q
          return <QuestionCard key={_id} {...q} />
        })}
      </div>
      <div className={styles.footer}>Footer</div>
    </>
  )
}

export default List
