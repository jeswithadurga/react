export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending';
  joinDate: string;
  lastLogin: string;
}

export const sampleUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'Active',
    joinDate: '2023-01-15',
    lastLogin: '2024-01-15 10:30 AM',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
    status: 'Active',
    joinDate: '2023-03-20',
    lastLogin: '2024-01-14 09:15 AM',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Moderator',
    status: 'Inactive',
    joinDate: '2023-02-10',
    lastLogin: '2024-01-10 02:45 PM',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'User',
    status: 'Pending',
    joinDate: '2024-01-01',
    lastLogin: 'Never',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@example.com',
    role: 'Admin',
    status: 'Active',
    joinDate: '2022-11-30',
    lastLogin: '2024-01-15 11:20 AM',
  },
  {
    id: 6,
    name: 'Diana Davis',
    email: 'diana.davis@example.com',
    role: 'User',
    status: 'Active',
    joinDate: '2023-07-12',
    lastLogin: '2024-01-13 04:30 PM',
  },
  {
    id: 7,
    name: 'Eva Martinez',
    email: 'eva.martinez@example.com',
    role: 'Moderator',
    status: 'Active',
    joinDate: '2023-05-18',
    lastLogin: '2024-01-15 08:45 AM',
  },
  {
    id: 8,
    name: 'Frank Thompson',
    email: 'frank.thompson@example.com',
    role: 'User',
    status: 'Inactive',
    joinDate: '2023-09-05',
    lastLogin: '2024-01-05 01:20 PM',
  },
  {
    id: 9,
    name: 'Grace Lee',
    email: 'grace.lee@example.com',
    role: 'Admin',
    status: 'Active',
    joinDate: '2022-12-22',
    lastLogin: '2024-01-15 12:00 PM',
  },
  {
    id: 10,
    name: 'Henry Garcia',
    email: 'henry.garcia@example.com',
    role: 'User',
    status: 'Pending',
    joinDate: '2024-01-08',
    lastLogin: 'Never',
  },
  {
    id: 11,
    name: 'Ivy Chen',
    email: 'ivy.chen@example.com',
    role: 'User',
    status: 'Active',
    joinDate: '2023-04-14',
    lastLogin: '2024-01-14 03:15 PM',
  },
  {
    id: 12,
    name: 'Jack Robinson',
    email: 'jack.robinson@example.com',
    role: 'Moderator',
    status: 'Active',
    joinDate: '2023-06-28',
    lastLogin: '2024-01-15 07:30 AM',
  },
];