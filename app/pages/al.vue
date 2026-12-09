
    <style>
        body {
            background-color: #222831; /* رنگ اصلی پس‌زمینه */
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
        }

        .table-container {
            width: 90%;
            max-width: 1000px;
            background-color: #393E46; /* رنگ پس‌زمینه کانتینر */
            border-radius: 15px;
            overflow: hidden; /* برای اینکه گوشه‌های ردیف‌ها از گردی کانتینر بیرون نزند */
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
            border: 1px solid #948979;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            color: #DFD0B8; /* رنگ متن اصلی */
            text-align: right;
        }

        thead {
            background-color: #222831; /* هدر تیره تر برای تمایز */
        }

        th {
            padding: 20px;
            font-size: 1.1rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-bottom: 2px solid #948979;
        }

        td {
            padding: 15px 20px;
            border-bottom: 1px solid #4e545e; /* خطوط بسیار ملایم بین ردیف‌ها */
            font-size: 0.95rem;
        }

        /* افکت تغییر رنگ در هنگام هاور (Hover) */
        tbody tr:hover {
            background-color: #4e545e;
            transition: background-color 0.3s ease;
            cursor: pointer;
        }

        /* ردیف‌های یکی در میان (Zebra Stripes) برای خوانایی بهتر */
        tbody tr:nth-child(even) {
            background-color: #343a42;
        }

        /* استایل دادن به یک ستون خاص (مثلاً وضعیت یا عدد) */
        .status-badge {
            background-color: #948979;
            color: #222831;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: bold;
        }

        /* استایل برای ستون قیمت یا اعداد مهم */
        .highlight {
            color: #DFD0B8;
            font-weight: bold;
            font-family: 'Courier New', Courier, monospace;
        }

    </style>


<template>

    <div class="table-container ">
    <table>
        <thead>
            <tr>
                <th>شناسه</th>
                <th>نام پروژه</th>
                <th>توسعه‌دهنده</th>
                <th>تاریخ</th>
                <th>وضعیت</th>
                <th>هزینه (USD)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>#001</td>
                <td>طراحی داشبورد Nuxt</td>
                <td>علی رضایی</td>
                <td>۱۴۰۲/۰۸/۲۰</td>
                <td><span class="status-badge">در حال انجام</span></td>
                <td class="highlight">$1,200</td>
            </tr>
            <tr>
                <td>#002</td>
                <td>اپلیکیشن موبایل Vue</td>
                <td>سارا احمدی</td>
                <td>۱۴۰۲/۰۸/۲۲</td>
                <td><span class="status-badge">تکمیل شده</span></td>
                <td class="highlight">$2,500</td>
            </tr>
            <tr>
                <td>#003</td>
                <td>سایت فروشگاهی</td>
                <td>محمد اکبری</td>
                <td>۱۴۰۲/۰۹/۰۱</td>
                <td><span class="status-badge">در انتظار</span></td>
                <td class="highlight">$850</td>
            </tr>
            <tr>
                <td>#004</td>
                <td>سیستم مدیریت انبار</td>
                <td>مهدی کریمی</td>
                <td>۱۴۰۲/۰۹/۰۵</td>
                <td><span class="status-badge">در حال انجام</span></td><td class="highlight">$3,100</td>
            </tr>
            <tr>
                <td>#005</td>
                <td>پورتفولیو شخصی</td>
                <td>امیر حسین</td>
                <td>۱۴۰۲/۰۹/۱۰</td>
                <td><span class="status-badge">تکمیل شده</span></td>
                <td class="highlight">$450</td>
            </tr>
        </tbody>
    </table>
</div>


</template>