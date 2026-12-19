import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to Our University</h1>
      <ul>
        <li>
          <Link href="/students/1">Student details</Link>
        </li>
        <li>
          <Link href="/server-client">Server date and counter</Link>
        </li>
        <li>
          <Link href="/static-rendering">University information</Link>
        </li>
        <li>
          <Link href="/dynamic-rendering">Server time</Link>
        </li>
        <li>
          <Link href="/users">Users</Link>
        </li>
        <li>
          <Link href="/users/parallel-fetching">Posts and comments</Link>
        </li>
        <li>
          <Link href="/crud">Manage posts</Link>
        </li>
        <li>
          <Link href="/blog?page=1">Blog</Link>
        </li>
        <li>
          <Link href="/books">Books</Link>
        </li>
        <li>
          <Link href="/fresh-data">Fresh data</Link>
        </li>
        <li>
          <Link href="/cached-data">Cached data</Link>
        </li>
        <li>
          <Link href="/employee/login">Employee login</Link>
        </li>
        <li>
          <Link href="/posts">Configured posts API</Link>
        </li>
        <li>
          <Link href="/students">Students</Link>
        </li>
        <li>
          <Link href="/feedback">Feedback</Link>
        </li>
        <li>
          <Link href="/destinations">Destinations</Link>
        </li>
      </ul>
    </>
  );
}
