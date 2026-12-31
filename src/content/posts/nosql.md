---
title: "NoSQL介绍"
date: 2020-09-21
category: "Redis"
slug: "nosql"
oldPath: "/2020/09/21/Redis/NoSQL/"
---

# NoSQL:

数据类型：聚合模型

# MongoDB：

基于分布式文件存储的数据库。介于关系型数据库和非关系型数据库之间的产品。

# NoSQL数据库的四大类：

KV键值、文件型数据库（BSON格式较多）、列存储数据库、图关系数据库。四者比对如下：

![image-20200921222249034](/blogimg/image-20200921222249034.png)

# 在分布式数据库中CAP原理CAP+BASE：

## 传统的ACID分别是什么：（关系型数据库）

A(Atomicity)原子性

C(Consistency)一致性

I(Isolation)独立性

D(Durability)持久性

![image-20200921223104548](/blogimg/image-20200921223104548.png)

## CAP:

C:Consisteny(强一致性)

A:Availability(可用性)

P:Partition tolerance(分区容错性)
