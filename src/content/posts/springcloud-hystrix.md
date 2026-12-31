---
title: "5.熔断器 Hystrix 的使用"
date: 2020-04-30
category: "SpringCloud"
slug: "springcloud-hystrix"
oldPath: "/2020/04/30/SpringCloud/5.熔断器Hystrix的使用+ 可视化监控Dashboard和Turbine/"
---

# 什么是Hystrix之熔断和降级

官方:在分布式环境中，不可避免地会有许多服务依赖项中的某些失败。Hystrix是一个库，可通过添加等待时间容限和容错逻辑来帮助你控制这些分布式服务之间的交互。Hystrix通过隔离服务之间的访问点，停止服务之间的级联故障并提供后备选项实现此目的，所有这些都可以提高系统的整体弹性。

总体来说[Hystrix]就是一个能进行熔断和降级的库，通过使用它能提高整个系统的弹性。



# 什么是熔断和降级

举个例子，此时我们整个微服务系统是这样的。服务A调用了服务B，服务B在调用了服务C，但是因为某些原因，服务C顶不住了，这个时候大量请求会在服务C阻塞。

![img](/blogimg/640-20200430100748935.jpeg)

服务C阻塞了还好，毕竟只是一个系统崩溃了。但是请注意这个时候因为服务C不能返回响应，那么服务B调用服务C的请求就会阻塞，同理服务B阻塞了，那么服务A夜壶一阻塞崩溃。

***  请注意，为什么阻塞会崩溃。因为这些请求会消耗占用系统的线程、IO等资源，消耗完系统服务器就崩了。

![img](/blogimg/640-20200430101129919.jpeg)

这就叫服务雪崩。

所谓熔断就是服务雪崩的一种有效解决方案。当指定时间窗内的请求失败率达到设定阈值时，系统将通过断路器直接将此请求链路断开。

也就是我们上面服务B调用服务C在指定时间窗内，调用的失败率到达了一定的值，那么[Hystrix]则会自动讲服务B与C之间的请求都断了，以免导致服务雪崩现象。

其实这里所讲的熔断就是指的[Hystrix]中的断路器模式，

降级是为了更好的用户体验，当一个方法调用异常时，通过执行另一种代码逻辑来给用户友好的回复。这也就是对应着[Hystrix]后备处理模式。可以通过设置fallbackMethod来给一个方法设置备用的代码逻辑。比如这个时候有一个热点新闻出现了，我们会推荐给用户查看详情，然后用户会通过id去查看新闻的详情，但是因为这条新闻太火了，大量用户同时访问可能会导致系统崩溃，那么我么就进行服务降级，一些请求会做一些降级处理比如当前人数太多请稍后查看等等。

```
// 指定了后备方法调用
@HystrixCommand(fallbackMethod = "getHystrixNews")
@GetMapping("/get/news")
public News getNews(@PathVariable("id") int id) {
 	// 调用新闻系统的获取新闻api 代码逻辑省略*
}
//
public News getHystrixNews(@PathVariable("id") int id) {
  // 做服务降级
  // 返回当前人数太多，请稍后查看
}
```

# 使用Feign Hystrix

依然使用子模块：service-feign

pom文件不需要变化，因为spring-cloud-starter-openfeign已经自带了Hystrix。

修改配置文件application.yml,增加如下：

```
feign:
 hystrix:
  enabled: true
# 熔断器DashBoard: actuator在boot2.0调整后开关web端点的配置，*代表开启所有
management:
  endpoints:
    web:
      exposure:
        include: "*"
```

接着新建类ServiceHiHystrix继承ServiceHi接口，里面实现了失败下的返回信息：

```
@Service
public class ServiceHiHystrix implements ServiceHi {
    @Override
    public String sayHiFromServiceHi(String name) {
        return "hello " + name + ",this message send failed";
    }
}
```

更改ServiceHi接口，添加上fallback类为刚才新建的类：

```
@FeignClient(value = "data-server",fallback = ServiceHiHystrix.class)
```

启动server-feign，data-server和eureka-server测试。

打开：http://localhost:8765/hello/test。

![image-20200430111215839](/blogimg/image-20200430111215839.png)

接着，关掉服务提供者data-server，来模拟服务宕机的情况，重新访问：http://localhost:8765/hello/test。

![image-20200430111259661](/blogimg/image-20200430111259661.png)

返回了新建的错误信息。

# 可视化熔断器监控Hystrix Dashboard和Turbine

## Hystrix Dashboard

Hystrix-dashboard是一款针对Hystrix进行实时监控的工具，通过Hystrix Dashboard我们可以在直观地看到各Hystrix Command的请求响应时间，请求成功率等数据。

在server-feign模块继续修改，上面已经在该模块添加了熔断器。

首先添加依赖：

```
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <!--spring boot 1.X：spring-cloud-starter-hystrix-->
  <artifactId>spring-cloud-starter-netflix-hystrix</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <!--spring boot 1.X：spring-cloud-starter-hystrix-dashboard-->
  <artifactId>spring-cloud-starter-netflix-hystrix-dashboard</artifactId>
</dependency>
```

启动类修改：

```
@EnableHystrixDashboard
@EnableCircuitBreaker
```

启动工程访问：http://localhost:8765/hystrix，将会看到如下界面：

![image-20200430112702781](/blogimg/image-20200430112702781.png)

图中会有一些提示：

- Cluster via Turbine (default cluster): http://turbine-hostname:port/turbine.stream 
- Cluster via Turbine (custom cluster): http://turbine-hostname:port/turbine.stream?cluster=[clusterName]
- Single Hystrix App: http://hystrix-app:port/hystrix.stream

大概意思就是如果查看默认集群使用第一个url，查看指定集群使用第二个url，单个应用的监控使用最后一个，单个应用输入：http://localhost:8765/actuator/hystrix.stream，输入之后点击monitor，进入页面。

如果没有请求会先显示Loading …，访问http://localhost:9001/hystrix.stream 也会不断的显示ping。

![image-20200430113122523](/blogimg/image-20200430113122523.png)

请求服务http://localhost:8765/hello/test，就可以看到监控的效果了。

![image-20200430113400187](/blogimg/image-20200430113400187.png)

![img](/blogimg/9428.png)

到此单个应用的熔断监控已经完成了。

# Turbine

只使用Hystrix Dashboard的话，只能看到单个应用内的服务信息，这明显不够，需要一个工具能让我们汇总系统内多个服务的数据并显示到Hystrix Dashboard上，这个工具就是Turbine。

在复杂的分布式系统中，相同服务的节点经常需要部署上百甚至上千个，很多时候，运维人员希望能够把相同服务的节点状态以一个整体集群的形式展现出来，这样可以更好的把握整个系统的状态。

注意：***

为了演示Turbine，在这里重新新建一个子模块，名为hystrix-dashboard-turbine。

创建新模块作为单独的监控节点模块，是因为演示dashboard的时候是耦合在了server-feign中，而Turbine需要同时监控多个服务消费者，把他耦合在一个消费者里显得不合时宜。

创建后，pom.xml中引入：

```
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <!--spring boot 1.X：spring-cloud-starter-hystrix-dashboard-->
  <artifactId>spring-cloud-starter-netflix-hystrix-dashboard</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <artifactId>spring-cloud-netflix-turbine</artifactId>
</dependency>
```

启动类中@EnableTurbine和@EnableHystrixDashboard：

```
@SpringBootApplication
@EnableTurbine
@EnableHystrixDashboard
public class HystrixDashboardTurbineApplication {

    public static void main(String[] args) {
        SpringApplication.run(HystrixDashboardTurbineApplication.class, args);
    }

}
```

yml中：

```
server:
  port: 8767
spring:
  application:
    name: hystrix-dashboard-turbine
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka
#熔断器turbine
turbine:
  aggregator:
    cluster-config: default
  cluster-name-expression: new String("default")
  app-config: service-feign,service-feign-2
```

代码重点：***

- 新模块端口号为：8767

- turbine.appConfig ：配置Eureka中的serviceId列表，表明监控哪些服务（这里指定为SERVICE-FEIGN, SERVICE-FEIGN-2，稍后说）

- turbine.aggregator.clusterConfig ：指定聚合哪些集群，多个使用”,”分割，默认为default。可使用http://…/turbine.stream?cluster={clusterConfig之一}访问

- turbine.clusterNameExpression ：

- - clusterNameExpression指定集群名称，默认表达式appName；此时：turbine.aggregator.clusterConfig需要配置想要监控的应用名称；
  - 当clusterNameExpression: default时，turbine.aggregator.clusterConfig可以不写，因为默认就是default；
  - 当clusterNameExpression: metadata[‘cluster’]时，假设想要监控的应用配置了eureka.instance.metadata-map.cluster: ABC，则需要配置，同时turbine.aggregator.clusterConfig: ABC

完成这些步骤后，我们还需要调整下服务提供者，我们需要两个服务提供者同时运行。

 将8765（service-feign）的服务提供者改为8766，名称改为：service-feign-2，运行起来，别忘了在运行设置中设置允许多个实例运行。修改后的service-feign的yml是：

```
server:
 # 服务端口号
 port: 8766
spring:
 application:
  # 服务名，即serviceId
  name: service-feign-2
eureka:
 client:
  serviceUrl:
   # 安全认证的服务注册中心地址
   defaultZone: http://localhost:8761/eureka
# 熔断器设置
feign:
 hystrix:
  enabled: true
# 熔断器DashBoard: actuator在boot2.0调整后开关web端点的配置，*代表开启所有
management:
 endpoints:
  web:
   exposure:
    include: "*"
```

访问：先http://localhost:8767/turbine.stream，在分别访问http://localhost:8765/hello/1232312、http://localhost:8766/hello/1232312

![image-20200430155641667](/blogimg/image-20200430155641667.png)

进行图形化监控查看，输入：http://localhost:8767/hystrix ，返回酷酷的小熊界面，输入： http://localhost:8767/turbine.stream ，然后点击 Monitor Stream ,可以看到出现了监控列表:

![image-20200430155816659](/blogimg/image-20200430155816659.png)

上面只是一个监控。

## 聚合监控列表：

监控不同的服务熔断，首先得是不同的rpc调用，也就是消费者的熔断函数要是两个不同的，或者，消费者去调用的是两个不同的服务提供者！这样才会有多个监控表。

- 新的消费目标（新的服务提供者）
- 或者是一个新的消费熔断器。

修改server-feign子模块

1、ServiceHi接口的调用变为sayHiFromServiceHi2，value也指向另一个服务提供者data-server-2（新的消费目标（新的服务提供者））

```
@FeignClient(value = "data-server-2", fallback = ServiceHiHystrix.class)
public interface ServiceHi {
  /**
   \* <p>通过Feign伪Http客户端调用service-hi提供的服务</p>
  @GetMapping("/hi/{name}")
  String sayHiFromServiceHi2(@PathVariable(value = "name") String name);
}
```

2、修改熔断器ServiceHiHystrix（新的消费熔断器）

```
@Service
public class ServiceHiHystrix implements ServiceHi {
    @Override
    public String sayHiFromServiceHi2(String name) {
        return "hello" + name +", this message send failed. By Hystrix.";
    }
}
```

3、当然，随之更改的是HelloController，需要改为`return serviceHi.sayHiFromServiceHi2`

```
@RestController
public class HelloController {

    /** 注入服务"service-hi"的Feign客户端ServiceHi */
    @Autowired
    private ServiceHi serviceHi;

    /**
     * 调用Feign客户端提供的服务，自带负载均衡
     * @param name
     * @return
     */
    @GetMapping("/hello/{name}")
    public String sayHi(@PathVariable String name){
        //调用Feign客户端ScheduleServiceHi的接口
        return serviceHi.sayHiFromServiceHi2(name);
    }
}
```

这样改完后，重启这个8766的服务消费者。

最后得到：

![image-20200430161110248](/blogimg/image-20200430161110248.png)

- 上方两排：不同的熔断器
- 下方两排：不同的消费提供者
