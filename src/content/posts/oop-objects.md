---
title: "第一章 对象的概念"
date: 2020-08-31
category: "On Java8"
slug: "oop-objects"
oldPath: "/2020/08/31/On Java8/第一章 对象的概念/"
---

面向对象编程是一种编程思维方式和编码架构。



# 集合

List：常用于保存序列；

Map：常用于将对象与其他对象关联；

Set：只能保存非重复的值；

其他包括队列（Queue）、树（Tree）、栈（Stack）、堆（Heap）等等。

## ArrayList和LinkedList区别：

两者具有相同接口和外部行为，但是在某些操作中它们的效率差别很大。在ArrayList中随机查找元素是很高效的，而LinkedList随机查找效率低下。反之，在LinkedList中插入元素的效率要比在ArrayList中高。由于底层数据结构的不同，每种集合类型在执行相同的操作时会表现出效率上的差异。

## 面向对象编程的一个优点是：

设计良好的java程序代码更容易被人阅读理解。由于java类库的复用性，通常程序要写的代码也会少的多。
