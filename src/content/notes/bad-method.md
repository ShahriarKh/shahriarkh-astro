---
title: The BAD Method
slug: the-bad-method
---

After some time being the unintended — but not unhappy — CTO of our family business, I faced different kinds of, and worse than that, duplicate data. ... duplicate isn't always easy to spot. you can't just search for similar names to find duplicates, and more technical tricks like checking file contents or comparing bytes don't come in handy if part of sales records are saved in an excel sheet and you have that data in a database too, while a subset of it is also in paper records.

Having the same data in various shapes in different places is somehow inevitable, because different people at the company use different tools and apps, and you SHOULD take regular backups to make sure every service has some sort of "restore point" when things go wrong (or get destroyed...).

I am not talking about just regular data, like payments or customer orders or pictures of the last week's pizza party 🍕. Every business has other important data like employee information, documentations about technical things (like how to setup a thermal printer), code (if you have in-house tools made by yourself) and business flows (how are orders processed?). and if these things aren't dlcumented where you are, it's never late to start doing it.

Taking backup of all these items is necessary, but with data coming in dofferent shapes and sizes, it's hardly ever clean, and your backups would look like a basement; you just put stuff there to keep them for when they are needed, and it's good, but wouldn't it be better if the basement was clean and organized? so not only you could have find what you wanted easier, but being organized automatically let you get rid of unwanted or "unvaluable" stuff.

Your task is to put your business in a hard drive: you have limited space, you need some structure to find things you want easily and put items where they should be without thinking too much, and you want your business to be REPRODUCIBLE! that's the most important part — which I'll talk about shortly — and this is where the BAD method comes to rescue!

-- the ETL