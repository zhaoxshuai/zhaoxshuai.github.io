---
title: "控制流"
date: 2020-09-09
category: "On Java8"
slug: "control-flow"
oldPath: "/2020/09/09/On Java8/控制流/"
---

# Break和continue关键字用法：

1.  简单的一个continue会退回最内层循环的开头（顶部），并继续执行。
2.  带有标签的continue会到达标签的位置，并重新进入紧接在那个标签后面的循环。
3.  break会中断当前循环，并移离当前标签的末尾。
4.  带标签的break会中断当前循环，并移离由那个标签指示的循环末尾。

# this关键字：

表示当前对象。

```
public class Leaf {

    int i = 0;

    Leaf increment() {
        i++;
        return this;
    }

    void print() {
        System.out.println("i = " + i);
    }

    public static void main(String[] args) {
        Leaf x = new Leaf();
        x.increment().increment().increment().print();
    }
}
```

输出：

```
i=3
```

# 垃圾回收器如何工作？

“自适应的、分代的、停止-复制、标记-清扫”式的垃圾回收器。

# static关键字

在类中只初始化一次。

# final关键字

被final修饰的属性不能被修改，修饰的类不能被继承。

# 多态：

多态提供了另一个维度的接口与实现分离，以解耦做什么和怎么做。多态不仅能改善代码的组织，提高代码的可读性。
