---
title: "Nginx 配置"
date: 2020-04-27
category: "服务器"
slug: "nginx-config"
oldPath: "/2020/04/27/服务器/Nginx/nginx配置/"
---

# 1、简介

Nginx是一款轻量级的网页服务器、反向代理服务器。相较于Apache、lighttpd具有占有内存少，稳定性高等优势。**它最常的用途是提供反向代理服务。**

# 2、安装

## a、准备工作

Nginx的安装依赖于以下三个包，意思就是在安装Nginx之前首先必须安装一下的三个包，注意安装顺序如下：

　　1 SSL功能需要openssl库，直接通过yum安装: #yum install openssl

　　2 gzip模块需要zlib库，直接通过yum安装: #yum install zlib

　　3 rewrite模块需要pcre库，直接通过yum安装: #yum install pcre

## b、安装Nginx依赖项和Nginx

### 　　1 使用yum安装nginx需要包括Nginx的库，安装Nginx的库

　　　　#rpm -Uvh http://nginx.org/packages/centos/7/noarch/RPMS/nginx-release-centos-7-0.el7.ngx.noarch.rpm

### 　　2 使用下面命令安装nginx

　　　　#yum install nginx

### 　　3 启动Nginx

　　　　#service nginx start

# 3、直接浏览器访问localhost就会出现Nginx的欢迎界面表示安装成功，否则就是失败了

　默认80端口加入防火墙访问白名单中：firewall-cmd --permanent --zone=public --add-port=80/tcp

　　使用firewall-cmd --reload命令使其生效

# 4、配置Nginx

```
cd /usr/local/nginx/conf
ls
vi nginx.conf
```

ls

vi nginx.con

![image-20200427091420834](/blogimg/image-20200427091420834.png)

详细介绍：https://yq.aliyun.com/articles/700682
