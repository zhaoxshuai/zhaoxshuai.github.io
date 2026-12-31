---
title: "MongoDB 创建数据库"
date: 2020-09-01
category: "MongoDB"
slug: "mongodb-create"
oldPath: "/2020/09/01/MongoDB/1.创建数据库/"
---

# MongoDB连接：

执行mongo

# MongoDB创建数据库：

```sql
use database_name
```

查看数据库：

```sql
show dbs
```

新创建的数据库刚开始会看不到，必须向数据库插入一条数据。

```sql
db.database_name.insert({"name":"XXX"})
```

在执行show dbs,就会看到新建的数据库。
