---
title: "FTP 5.用户鉴权"
date: 2020-04-25
category: "服务器"
slug: "ftp-auth"
oldPath: "/2020/04/25/服务器/FTP/5.用户鉴权/"
---

1、关于鉴权

因为用户 ftptest 是 nologin的，所以存在鉴权的问题。 如果鉴权问题不解决，就是永不停息的 530错误

2、鉴权方式

a、pam.d/vsftpd文件

`vi /etc/pam.d/vsftpd`

注释掉/etc/pam.d/vsftpd文件里这一行：
\#auth required pam_shells.so
这样不去鉴权，从而允许 ftptest 这种 nologin用户登录 ftp 服务器.

b、shells文件

`vi /etc/shells`

在/etc/shells文件里面增加一行：

`/sbin/nologin`

这样允许不能登录系统的用户通过鉴权

![image-20200425124837000](/blogimg/image-20200425124837000.png)
