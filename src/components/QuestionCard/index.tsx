import React, { FC } from 'react'
import styles from './index.module.scss'

type PropsType = {
  _id: string
  title: string
  isPublished: boolean
  isStar: boolean
  answerCount: number
  createdAt: string
  //   publishQuestion?: (id: string) => void
  //   deleteQuestion?: (id: string) => void
}

const QuestionCard: FC<PropsType> = (props: PropsType) => {
  //   const { _id, title, isPublished, deleteQuestion, publishQuestion } = props
  const { _id, title, isPublished, answerCount, createdAt } = props
  // 编辑问卷
  //   const publish = (id: string) => {
  //     publishQuestion && publishQuestion(id)
  //   }
  //   // 删除问卷
  //   const del = (id: string) => {
  //     deleteQuestion && deleteQuestion(id)
  //   }
  return (
    <>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.left}>
            <a href="#">{title}</a>
          </div>
          <div className={styles.right}>
            {isPublished ? <span style={{ color: 'green' }}>已发布</span> : <span>未发布</span>}
            &nbsp;
            <span>答卷: {answerCount}</span>
            &nbsp;
            <span>{createdAt}</span>
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.left}>
            <button>编辑问卷</button>
            <button>数据统计</button>
          </div>
          <div className={styles.right}>
            <button>标星</button>
            <button>复制</button>
            <button>删除</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default QuestionCard
