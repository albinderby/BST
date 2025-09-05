export function mergeSort(array) {

    _mergesort(0, array.length - 1);//initial calling of merge sort
    function _mergesort(start,end) {
        if (start !== end) {
            let mid = Math.floor((start +end) / 2);
            _mergesort(start, mid);
            _mergesort(mid+1, end);
            merge(start,mid,end);
        }
    }
    function merge(start, mid,end) {
    
        let pointer1 =start;
        let pointer2=mid+1;
         const leftEnd = mid;
        const temp = [];
        while (pointer1 <= leftEnd &&pointer2 <= end) {
            if (array[pointer1] < array[pointer2]) temp.push(array[pointer1++]);
            else {
               temp.push(array[pointer2++]);
            }
        }
        while (pointer1<= leftEnd) {
            temp.push(array[pointer1++]);
        }
        while (pointer2<= end) {
            temp.push(array[pointer2++]);
        }
        for (let i = 0; start <= end; i++) {
            array[start] = temp[i];
            start++;
        }
    }
    return array;
}

