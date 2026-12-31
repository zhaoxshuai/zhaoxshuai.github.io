---
title: "3.将 Eureka 改造为高可用集群"
date: 2020-04-18
category: "SpringCloud"
slug: "springcloud-eureka-ha"
oldPath: "/2020/04/18/SpringCloud/3将Eureka改造为高可用集群/"
---

## 将Eureka改造为高可用集群单机

## Eureka Server的致命缺陷

简单的服务注册中心Eureka Server与服务提供者Eureka Client的网络拓扑图

![在这里插入图片描述](/blogimg/640.png)

这种配置方式有以下致命缺陷：

​	· 当成千上万的服务提供者都向它单节点的服务注册中心进行注册时，它的负载是非常高的。

​	· 一旦这个单节点的服务注册中心挂掉，则所有服务提供者的注册信息都将变得不可用

## 创建eureka-ha子模块（high available的缩写）

创建单独的子模块eureka-ha

修改application.yml

```
---
# 高可用节点1的配置
server:
  port: 8771
spring:
  # 节点1的签名
  profiles:
    active: peer1
  # 服务名保持一致
  application:
    name: eureka-ha
eureka:
  instance:
    hostname: peer1
    prefer-ip-address: false
  client:
    # 进行注册（高可用配置、默认配置）
    register-with-eureka: true
    # 获取注册信息（高可用配置、默认配置）
    fetch-registry: true
    service-url:
      # 节点1向节点2、3进行服务注册
      defaultZone: http://localhost:8772/eureka/,http://localhost:8773/eureka/

---
  # 高可用节点2的配置
server:
  port: 8772
spring:
  # 节点2的签名
  profiles: peer2
  # 服务名保持一致
  application:
    name: eureka-ha
eureka:
  instance:
    hostname: peer2
    prefer-ip-address: false
  client:
    # 进行注册（高可用配置、默认配置）
    register-with-eureka: true
    # 获取注册信息（高可用配置、默认配置）
    fetch-registry: true
    service-url:
      # 节点2向节点1、3进行服务注册
      defaultZone: http://localhost:8771/eureka/,http://localhost:8773/eureka/

---
# 高可用节点3的配置
server:
  port: 8773
spring:
  # 节点3的签名
  profiles: peer3
  # 服务名保持一致
  application:
    name: eureka-ha
eureka:
  instance:
    hostname: peer3
    prefer-ip-address: false
  client:
    # 进行注册（高可用配置、默认配置）
    register-with-eureka: true
    # 获取注册信息（高可用配置、默认配置）
    fetch-registry: true
    service-url:
      # 节点2向节点1、3进行服务注册
      defaultZone: http://localhost:8771/eureka/,http://localhost:8772/eureka/

```

代码重点：

​	· 在yml文件中，通过---来区分多个文件，减少配置文件个数。

​	· 高可用配置中的节点，每个节点的端口号不同

​	· 高可用配置中的节点，所有节点的服务名相同，即spring.application.name相同

​	· 高可用配置中的节点，默认情况下，`register-with-eureka: true`、`fetch-registry: true`

​	· 高可用配置中的节点，需要向除自己之外的节点进行服务注册

​	· 高可用配置中，设置了每个节点的标签

```
spring:
  # 节点1的签名
  profiles:
    active: peer1
```

通过此标签来区分到底启动哪个配置页。

## 修改EurekaHaApplication启动类

和eureka一样，添加`@EnableEurekaServer`

```
package com.test.springcloud;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class EurekaHaApplication {

    public static void main(String[] args) {
        SpringApplication.run(EurekaHaApplication.class, args);
    }

}
```

## 启动三节点Eureka

因为是集群，所以要启动三个端口不同的实例，端口已经是yml文件中进行了设置。

在Edit configuration里自行设置三个运行配置，分别对应三个配置文件，注意图中箭头的设置。

![image-20200427134609618](/blogimg/image-20200427134609618.png)

![在这里插入图片描述](/blogimg/640-7966406.jpeg)

你也可以使用复制配置按钮：

![在这里插入图片描述](/blogimg/640-20200427135034775.jpeg)

如果你发现Edit configuration里没有eureka-ha，请手动添加：

![在这里插入图片描述](/blogimg/640-20200427135108999.jpeg)

最后，分别运行三个eureka-ha。

打开网页，输入 http://localhost:8771/ ， http://localhost:8772/ ，http://localhost:8773/
