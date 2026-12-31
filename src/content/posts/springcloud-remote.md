---
title: "4.远程调用服务"
date: 2020-04-30
category: "SpringCloud"
slug: "springcloud-remote"
oldPath: "/2020/04/30/SpringCloud/4.远程调用服务/"
---

# 1、需要三个角色

服务注册中心（eureka-server）、服务提供者（data-server）、服务消费者，其中服务注册中心就是我们上一篇的Eureka单机版启动既可，流程是首先启动注册中心，服务提供者生产服务并注册到服务中心中，消费者从服务中心中获取服务并执行。

# 服务提供者：使用data-server

子模块不需要做更改。

可以使用**@EnableDiscoveryClient代替@EnableEurekaClient**

## 两者区别：

注解@EnableEurekaClient上有@EnableDiscoveryClient注解，可以说基本就是@EnableEurekaClient上有@EnableDiscoveryClient功能，另外上面的注释中提到，其实@EnableEurekaClient注解就是一种方便使用eureka的注解而已，可以说使用其他的注册中心后，都可以使用@EnableDiscoveryClient注解，但是使用@EnableEurekaClient的情景，就是在服务采用eureka作为注册中心的时候，使用场景较为单一。

# 服务消费者：新建service-feign子模块

创建子模块service-feign

pom.xml

```
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>com.test.springcloud</groupId>
        <artifactId>springcloud</artifactId>
        <version>1.0</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.test.springcloud</groupId>
    <artifactId>service-feign</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>service-feign</name>
    <description>服务消费者</description>

    <dependencies>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-starter-openfeign</artifactId>
        </dependency>
    </dependencies>

</project>
```

## 然后在主程序引入：

```
@EnableFeignClients

@EnableEurekaClient
```

## 之后，修改application.yml

```
server:
  port: 8766
spring:
  application:
    name: service-feign-2
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka
```

# 远程调用

首先回顾一下data-server，它提供了一个上述eureka-hi服务提供了一个RESTful风格的接口：

TestController.java

```
@RestController
public class TestController {

    /*
    *  获取端口号
    * */
    @Value("${server.port}")
    private String port;

    /*
    *  定义一个简单接口
    * */
    @GetMapping("/hi/{name}")
    public String home(@PathVariable String name){
        return "hi " + name + ",I am from port :" + port;
    }
}
```

- 行为：GET
- 资源：/hi/{name}

在service-feign模块中编写调用data-server提供的接口的本地接口ServiceHi.java,如下：

```
/**
 * <p>一个Feign服务消费者接口</p>
 **/
@FeignClient(value = "data-server")
public interface ServiceHi {

    /**
     * <p>通过Feign伪Http客户端调用service-hi提供的服务</p>
     **/
    @GetMapping("/hi/{name}")
    String sayHiFromServiceHi(@PathVariable(value = "name") String name);
}
```

说明：

​	—通过@FeignClient标识当前接口是一个Feign客户端，`value = "data-server"`表示其针对的是名为data-server的服务。

​	— data-server则是我们data-server子模块的spring.application.name，这个name已经在eureka注册过。

​	— sayHiFromServiceHi方法为伪成Http客户端方法，与data-server的[GET] /hi/{name} 服务接口相对应。

之后，新建HelloController.java

```
package com.test.springcloud.controller;


import com.test.springcloud.service.ServiceHi;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;


/*
* 服务消费控制层
* */
@RestController
public class HelloController {

    @Resource
    private ServiceHi serviceHi;

    @GetMapping("/hello/{name}")
    public String sayHi(@PathVariable String name){

        return serviceHi.sayHiFromServiceHi(name);
    }
}
```

重点：

​	—— serviceHi.sayHiFromServiceHi(name)即通过Feign调用伪Http客户端的服务接口。

已经全部配置完毕，依次启动eureka-server、data-server和service-feign。可以看到俩个服务都已经在eureka注册。



访问 http://localhost:8765/hello/test ，即service-feign提供的服务接口。这个服务接口会通过Feign去调用服务data-server提供的服务接口。

在该调用中，Feign并不需要指定端口号，它并不知道这个方法所在的服务提供者现在在哪个端口运行，我们只需要向eureka寻求服务。

三个模块的拓扑图如下：

![在这里插入图片描述](/blogimg/640-8210992.png)

# 测试Feign负载均衡

Feign会对服务调用进行负载平衡，需要同时打开两个data-server服务，由于在同一台电脑上，就得把端口号从8763改为8764，然后同时开启8763和8764两个服务。

要同时运行两个端口不同的相同服务，需要在run configuration里面把allow parallle打开：

可以看到有两个data-server进行了注册。

访问http://localhost:8765/hello/test。

连续访问两次，发现两次会分别取调用data-server的两个服务节点。

最后是负载平衡的拓扑图：

![在这里插入图片描述](/blogimg/640-8211700.jpeg)
