// import java.util.Scanner;

// class SimpleInterest{
//     public static double Findinterset(Double pa,double rateofinterset,double time){
//         return ((pa*time*rateofinterset)/100);

//     }
//     public static void main(String[] args) {
//         Scanner sc=new Scanner(System.in);
//         System.out.println("enter the pa:");
//         double Pa=sc.nextDouble();
//         System.out.println("enter the rate of interst:");
//         double rate=sc.nextDouble();
//         System.out.println("enter the time:");
//         double time=sc.nextDouble();
//         System.out.println("the simple interset is :"+Findinterset(Pa,, rate, time));
//     }
// }


// import java.util.Scanner;
// class Palindrome_checker{
// public static int reverse(int num){
// while(num!=0)
// {
// int rev=((rev*10)+(num%10));
// num/=10;
// }
// return rev;
// }
// public static String checkPalindrome(int num)
// {
// int rev=reverse(num);
// return num==rev ?"palindrome number":"not a palindrome number";
// }
// public static void main(String [] args)
// {
// Scanner sc=new Scanner(System.in);
// int num=sc.nextInt();
// checkPalindrome(num);
// }
// }

import java.util.Scanner;
public class Alternative_EvenNumber{
public static void printAlternativeEvenNumber(int start,int end)
{
int count=1;
if(start !=0 || end !=0)
{
for(int i=start;i<=end;i++)
{
if(i==0){
System.out.println("the number is 0");
continue;
}
if(i%2==0)
{
if(count%2 == 0){
count++;
continue;
}else{
System.out.println(i);
count++;
}
}
}else{
System.out.println("the number is neigther \"even\"nor \"odd\"");
}
public static void main(String[args]){
Scanner sc=new Scanner(System.in);
System.out.println("provide the starting range:");
int start=sc.nextInt();
System.out.println("provide the ending range:");
int end=sc.nextInt();
printAlternativeEvenNumber(int start,int end)
}
}
}
}